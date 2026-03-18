import { db } from '../config/db';
import {
  BomTemplate,
  BomCalculationResult,
  BomLineItem,
  ComponentBomResult,
  MaterialCategory,
  MaterialUnit,
  BomTemplateFilters,
  CreateBomTemplateInput,
  UpdateBomTemplateInput,
  BomCalculationInput,
  BomByComponentInput,
} from '@erp/shared';

interface BomTemplateRow {
  id: string;
  villa_type: string;
  material_id: string;
  qty_per_villa: string;
  created_at: string;
  updated_at: string;
  // Joined from materials
  material_code: string;
  material_name: string;
  material_category: MaterialCategory;
  material_unit: MaterialUnit;
  material_rate_fils: number;
  stock_qty: string;
}

function rowToBomTemplate(row: BomTemplateRow): BomTemplate & { stock_qty: number } {
  return {
    id: row.id,
    villa_type: row.villa_type,
    material_id: row.material_id,
    qty_per_villa: parseFloat(row.qty_per_villa),
    material_code: row.material_code,
    material_name: row.material_name,
    material_category: row.material_category,
    material_unit: row.material_unit,
    material_rate_fils: row.material_rate_fils,
    stock_qty: parseFloat(row.stock_qty),
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

const BOM_JOIN = `
  SELECT
    bt.*,
    m.code   AS material_code,
    m.name   AS material_name,
    m.category AS material_category,
    m.unit   AS material_unit,
    m.rate_fils AS material_rate_fils,
    m.stock_qty AS stock_qty
  FROM bom_templates bt
  JOIN materials m ON m.id = bt.material_id
`;

export const bomRepository = {
  // -------------------------------------------------------------------------
  // Template CRUD
  // -------------------------------------------------------------------------

  async create(data: CreateBomTemplateInput): Promise<BomTemplate> {
    const result = await db.query<{ id: string }>(
      `INSERT INTO bom_templates (villa_type, material_id, qty_per_villa)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [data.villa_type, data.material_id, data.qty_per_villa],
    );
    return (await this.findById(result.rows[0].id)) as BomTemplate;
  },

  async findById(id: string): Promise<BomTemplate | null> {
    const result = await db.query<BomTemplateRow>(
      `${BOM_JOIN} WHERE bt.id = $1`,
      [id],
    );
    return result.rows[0] ? rowToBomTemplate(result.rows[0]) : null;
  },

  async findAll(filters: BomTemplateFilters): Promise<BomTemplate[]> {
    const conditions: string[] = ['1=1'];
    const params: unknown[] = [];
    let idx = 1;

    if (filters.villa_type) {
      conditions.push(`bt.villa_type = $${idx++}`);
      params.push(filters.villa_type);
    }
    if (filters.category) {
      conditions.push(`m.category = $${idx++}`);
      params.push(filters.category);
    }

    const result = await db.query<BomTemplateRow>(
      `${BOM_JOIN}
       WHERE ${conditions.join(' AND ')}
       ORDER BY bt.villa_type ASC, m.category ASC, m.code ASC`,
      params,
    );
    return result.rows.map(rowToBomTemplate);
  },

  async update(id: string, data: UpdateBomTemplateInput): Promise<BomTemplate | null> {
    const result = await db.query(
      `UPDATE bom_templates
       SET qty_per_villa = $1, updated_at = NOW()
       WHERE id = $2`,
      [data.qty_per_villa, id],
    );
    if ((result.rowCount ?? 0) === 0) return null;
    return this.findById(id);
  },

  async delete(id: string): Promise<boolean> {
    const result = await db.query(
      'DELETE FROM bom_templates WHERE id = $1',
      [id],
    );
    return (result.rowCount ?? 0) > 0;
  },

  /** List all distinct villa types that have at least one BOM entry */
  async listVillaTypes(): Promise<string[]> {
    const result = await db.query<{ villa_type: string }>(
      `SELECT DISTINCT villa_type FROM bom_templates ORDER BY villa_type ASC`,
    );
    return result.rows.map((r) => r.villa_type);
  },

  // -------------------------------------------------------------------------
  // Calculation engine
  // -------------------------------------------------------------------------

  /**
   * Core BOM calculation:
   *   For each material in the villa BOM:
   *     total_qty = qty_per_villa × villa_quantity
   *     shortage  = MAX(0, total_qty - stock_qty)
   *     cost      = total_qty × rate_fils
   */
  async calculate(input: BomCalculationInput): Promise<BomCalculationResult> {
    const { villa_type, quantity } = input;

    const result = await db.query<BomTemplateRow>(
      `${BOM_JOIN} WHERE bt.villa_type = $1 ORDER BY m.category ASC, m.code ASC`,
      [villa_type],
    );

    if (result.rows.length === 0) {
      throw new Error(`No BOM template found for villa type "${villa_type}"`);
    }

    let total_cost_fils = 0;
    let has_shortage = false;

    const items: BomLineItem[] = result.rows.map((row) => {
      const qty_per_villa = parseFloat(row.qty_per_villa);
      const stock_qty = parseFloat(row.stock_qty);
      const total_qty = qty_per_villa * quantity;
      const shortage = Math.max(0, total_qty - stock_qty);
      const total_cost = Math.round(total_qty * row.material_rate_fils);

      total_cost_fils += total_cost;
      if (shortage > 0) has_shortage = true;

      return {
        material_id: row.material_id,
        material_code: row.material_code,
        material_name: row.material_name,
        category: row.material_category,
        unit: row.material_unit,
        qty_per_villa,
        total_qty,
        stock_qty,
        shortage,
        rate_fils: row.material_rate_fils,
        total_cost_fils: total_cost,
      };
    });

    return {
      villa_type,
      villa_quantity: quantity,
      items,
      total_cost_fils,
      has_shortage,
    };
  },

  /**
   * Component-level BOM lookup.
   * Returns all materials for a given component_code (e.g. "W01", "D04").
   * required_units = quantity (one set of materials per unit of the component).
   */
  async getBomByComponent(input: BomByComponentInput): Promise<ComponentBomResult> {
    const { component_code, quantity } = input;

    const result = await db.query<{
      material_code: string;
      role: string;
      confidence: string;
    }>(
      `SELECT material_code, role, confidence
       FROM component_bom_lines
       WHERE component_code = $1
       ORDER BY role ASC, material_code ASC`,
      [component_code],
    );

    if (result.rows.length === 0) {
      throw new Error(`No BOM found for component code "${component_code}"`);
    }

    return {
      component_code,
      quantity,
      materials: result.rows.map((row) => ({
        material_code: row.material_code,
        role: row.role,
        confidence: row.confidence,
        required_units: quantity,
      })),
    };
  },

  /**
   * Multi-villa calculation: calculate for multiple villa types at once.
   * Useful for project-level cost estimation.
   */
  async calculateMultiple(
    inputs: BomCalculationInput[],
  ): Promise<{
    results: BomCalculationResult[];
    grand_total_fils: number;
    has_any_shortage: boolean;
  }> {
    const results: BomCalculationResult[] = [];
    let grand_total_fils = 0;
    let has_any_shortage = false;

    for (const input of inputs) {
      const result = await this.calculate(input);
      results.push(result);
      grand_total_fils += result.total_cost_fils;
      if (result.has_shortage) has_any_shortage = true;
    }

    return { results, grand_total_fils, has_any_shortage };
  },
};
