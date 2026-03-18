import { db } from '../config/db';
import { QuotationItem, Template, LibraryItem, LibraryItemMaterial, QuotationItemInput } from '@erp/shared';

// ── Row shapes ──────────────────────────────────────────────────────────────

interface QuotationRow {
  id: string;
  project_id: string;
  name: string;
  total_cost_fils: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface QuotationItemRow {
  id: string;
  project_id: string;
  quotation_id: string | null;
  item_type: string;
  template_id: string | null;
  width_mm: string | null;
  height_mm: string | null;
  custom_item_id: string | null;
  custom_name: string | null;
  custom_rate_fils: string | null;
  saved_item_id: string | null;
  quantity: string;
  sort_order: string;
  created_at: string;
  t_id: string | null;
  t_code: string | null;
  t_name: string | null;
  t_parent_code: string | null;
  t_design_type: string | null;
  t_panel_count: string | null;
  t_default_width_mm: string | null;
  t_default_height_mm: string | null;
  t_system: string | null;
  t_layout_json: Record<string, unknown> | null;
  t_is_base: boolean | null;
  t_is_active: boolean | null;
  t_created_at: string | null;
  t_updated_at: string | null;
  si_id: string | null;
  si_name: string | null;
  si_category: string | null;
  si_base_template_code: string | null;
  si_total_cost_fils: string | null;
  si_created_at: string | null;
  si_updated_at: string | null;
}

function rowToItem(row: QuotationItemRow, savedItemMaterials?: LibraryItemMaterial[]): QuotationItem {
  let template: Template | undefined;
  if (row.t_id) {
    template = {
      id: row.t_id,
      code: row.t_code!,
      name: row.t_name!,
      parent_code: row.t_parent_code,
      design_type: row.t_design_type as Template['design_type'],
      panel_count: parseInt(row.t_panel_count!, 10),
      default_width_mm: parseInt(row.t_default_width_mm!, 10),
      default_height_mm: parseInt(row.t_default_height_mm!, 10),
      system: row.t_system,
      layout_json: row.t_layout_json,
      is_base: row.t_is_base!,
      is_active: row.t_is_active!,
      created_at: row.t_created_at!,
      updated_at: row.t_updated_at!,
    };
  }

  let saved_item: LibraryItem | undefined;
  if (row.si_id) {
    saved_item = {
      id: row.si_id,
      name: row.si_name!,
      category: row.si_category!,
      base_template_code: row.si_base_template_code,
      total_cost_fils: parseInt(row.si_total_cost_fils ?? '0', 10),
      materials: savedItemMaterials ?? [],
      created_at: row.si_created_at!,
      updated_at: row.si_updated_at!,
    };
  }

  return {
    id: row.id,
    project_id: row.project_id,
    item_type: row.item_type as 'template' | 'custom' | 'saved_item',
    template_id: row.template_id,
    template,
    width_mm: row.width_mm ? parseInt(row.width_mm, 10) : null,
    height_mm: row.height_mm ? parseInt(row.height_mm, 10) : null,
    custom_item_id: row.custom_item_id,
    custom_name: row.custom_name,
    custom_rate_fils: row.custom_rate_fils ? parseInt(row.custom_rate_fils, 10) : null,
    saved_item_id: row.saved_item_id,
    saved_item,
    quantity: parseInt(row.quantity, 10),
    sort_order: parseInt(row.sort_order, 10),
    created_at: row.created_at,
  };
}

const ITEM_JOIN = `
  SELECT
    qi.*,
    t.id           AS t_id,
    t.code         AS t_code,
    t.name         AS t_name,
    t.parent_code  AS t_parent_code,
    t.design_type  AS t_design_type,
    t.panel_count  AS t_panel_count,
    t.default_width_mm  AS t_default_width_mm,
    t.default_height_mm AS t_default_height_mm,
    t.system       AS t_system,
    t.layout_json  AS t_layout_json,
    t.is_base      AS t_is_base,
    t.is_active    AS t_is_active,
    t.created_at   AS t_created_at,
    t.updated_at   AS t_updated_at,
    si.id          AS si_id,
    si.name        AS si_name,
    si.category    AS si_category,
    si.base_template_code AS si_base_template_code,
    si.total_cost_fils    AS si_total_cost_fils,
    si.created_at  AS si_created_at,
    si.updated_at  AS si_updated_at
  FROM quotation_items qi
  LEFT JOIN templates t ON t.id = qi.template_id
  LEFT JOIN items si ON si.id = qi.saved_item_id
`;

async function loadItems(rows: QuotationItemRow[]): Promise<QuotationItem[]> {
  const savedItemIds = rows.filter((r) => r.si_id).map((r) => r.si_id as string);
  const matsByItemId = new Map<string, LibraryItemMaterial[]>();

  if (savedItemIds.length > 0) {
    const mats = await db.query<{
      id: string; item_id: string; material_code: string;
      material_name: string | null; quantity: string;
      unit_rate_fils: number; total_cost_fils: number;
    }>(
      `SELECT im.*, m.name AS material_name
       FROM item_materials im
       LEFT JOIN materials m ON m.code = im.material_code
       WHERE im.item_id = ANY($1)`,
      [savedItemIds],
    );
    for (const row of mats.rows) {
      const list = matsByItemId.get(row.item_id) ?? [];
      list.push({
        id: row.id,
        item_id: row.item_id,
        material_code: row.material_code,
        material_name: row.material_name,
        quantity: parseFloat(row.quantity),
        unit_rate_fils: row.unit_rate_fils,
        total_cost_fils: row.total_cost_fils,
      });
      matsByItemId.set(row.item_id, list);
    }
  }

  return rows.map((row) =>
    rowToItem(row, row.si_id ? matsByItemId.get(row.si_id) ?? [] : undefined),
  );
}

export interface QuotationSummary {
  id: string;
  project_id: string;
  name: string;
  total_cost_fils: number;
  status: string;
  item_count: number;
  created_at: string;
  updated_at: string;
}

export const quotationRepository = {
  // ── Quotation CRUD ────────────────────────────────────────────────────────

  async createQuotation(projectId: string, name: string): Promise<QuotationSummary> {
    const result = await db.query<QuotationRow>(
      `INSERT INTO quotations (project_id, name) VALUES ($1, $2) RETURNING *`,
      [projectId, name],
    );
    const row = result.rows[0];
    return {
      id: row.id,
      project_id: row.project_id,
      name: row.name,
      total_cost_fils: parseInt(row.total_cost_fils, 10),
      status: row.status,
      item_count: 0,
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  },

  async listByProject(projectId: string): Promise<QuotationSummary[]> {
    const result = await db.query<QuotationRow & { item_count: string }>(
      `SELECT q.*, COUNT(qi.id)::int AS item_count
       FROM quotations q
       LEFT JOIN quotation_items qi ON qi.quotation_id = q.id
       WHERE q.project_id = $1
       GROUP BY q.id
       ORDER BY q.created_at ASC`,
      [projectId],
    );
    return result.rows.map((row) => ({
      id: row.id,
      project_id: row.project_id,
      name: row.name,
      total_cost_fils: parseInt(row.total_cost_fils, 10),
      status: row.status,
      item_count: parseInt((row as unknown as { item_count: string }).item_count ?? '0', 10),
      created_at: row.created_at,
      updated_at: row.updated_at,
    }));
  },

  async findQuotationById(id: string): Promise<QuotationSummary | null> {
    const result = await db.query<QuotationRow>(
      `SELECT * FROM quotations WHERE id = $1`,
      [id],
    );
    if (!result.rows[0]) return null;
    const row = result.rows[0];
    return {
      id: row.id,
      project_id: row.project_id,
      name: row.name,
      total_cost_fils: parseInt(row.total_cost_fils, 10),
      status: row.status,
      item_count: 0,
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  },

  async updateQuotationTotal(id: string, totalCostFils: number): Promise<void> {
    await db.query(
      `UPDATE quotations SET total_cost_fils = $1, updated_at = NOW() WHERE id = $2`,
      [totalCostFils, id],
    );
  },

  async deleteQuotation(id: string): Promise<void> {
    await db.query(`DELETE FROM quotations WHERE id = $1`, [id]);
  },

  // ── Item management ───────────────────────────────────────────────────────

  async createItems(
    projectId: string,
    items: QuotationItemInput[],
    quotationId?: string,
  ): Promise<void> {
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type === 'template') {
        await db.query(
          `INSERT INTO quotation_items
             (project_id, quotation_id, item_type, template_id, width_mm, height_mm, quantity, sort_order)
           VALUES ($1,$2,'template',$3,$4,$5,$6,$7)`,
          [projectId, quotationId ?? null, item.template_id, item.width_mm ?? null, item.height_mm ?? null, item.quantity, i],
        );
      } else if (item.type === 'saved_item') {
        await db.query(
          `INSERT INTO quotation_items
             (project_id, quotation_id, item_type, saved_item_id, quantity, sort_order)
           VALUES ($1,$2,'saved_item',$3,$4,$5)`,
          [projectId, quotationId ?? null, item.item_id, item.quantity, i],
        );
      } else {
        await db.query(
          `INSERT INTO quotation_items
             (project_id, quotation_id, item_type, custom_item_id, custom_name, custom_rate_fils, quantity, sort_order)
           VALUES ($1,$2,'custom',$3,$4,$5,$6,$7)`,
          [projectId, quotationId ?? null, item.custom_item_id ?? null, item.name, item.rate_fils, item.quantity, i],
        );
      }
    }
  },

  async deleteItemsByQuotation(quotationId: string): Promise<void> {
    await db.query(`DELETE FROM quotation_items WHERE quotation_id = $1`, [quotationId]);
  },

  async findByProject(projectId: string): Promise<QuotationItem[]> {
    const result = await db.query<QuotationItemRow>(
      `${ITEM_JOIN} WHERE qi.project_id = $1 AND qi.quotation_id IS NULL ORDER BY qi.sort_order ASC`,
      [projectId],
    );
    return loadItems(result.rows);
  },

  async findByQuotation(quotationId: string): Promise<QuotationItem[]> {
    const result = await db.query<QuotationItemRow>(
      `${ITEM_JOIN} WHERE qi.quotation_id = $1 ORDER BY qi.sort_order ASC`,
      [quotationId],
    );
    return loadItems(result.rows);
  },
};
