import { db } from '../config/db';
import {
  Material,
  StockMovement,
  MaterialCategory,
  MaterialUnit,
  StockMovementType,
  MaterialFilters,
  CreateMaterialInput,
  UpdateMaterialInput,
  StockAdjustmentInput,
} from '@erp/shared';

export interface MaterialRow {
  id: string;
  code: string;
  name: string;
  category: MaterialCategory;
  unit: MaterialUnit;
  rate_fils: number;
  stock_qty: string; // postgres numeric comes back as string
  bar_length_m: string | null;
  weight_gm: string | null;
  notes: string | null;
  rate_source_flag: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

function rowToMaterial(row: MaterialRow): Material {
  return {
    ...row,
    stock_qty: parseFloat(row.stock_qty),
    bar_length_m: row.bar_length_m !== null ? parseFloat(row.bar_length_m) : null,
    weight_gm: row.weight_gm !== null ? parseFloat(row.weight_gm) : null,
  };
}

export const materialRepository = {
  async create(data: CreateMaterialInput): Promise<Material> {
    const result = await db.query<MaterialRow>(
      `INSERT INTO materials
         (code, name, category, unit, rate_fils, stock_qty, bar_length_m, weight_gm, notes)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING *`,
      [
        data.code,
        data.name,
        data.category,
        data.unit,
        data.rate_fils,
        data.stock_qty ?? 0,
        data.bar_length_m ?? null,
        data.weight_gm ?? null,
        data.notes ?? null,
      ],
    );
    return rowToMaterial(result.rows[0]);
  },

  async findById(id: string): Promise<Material | null> {
    const result = await db.query<MaterialRow>(
      'SELECT * FROM materials WHERE id = $1',
      [id],
    );
    return result.rows[0] ? rowToMaterial(result.rows[0]) : null;
  },

  async findByCode(code: string): Promise<Material | null> {
    const result = await db.query<MaterialRow>(
      'SELECT * FROM materials WHERE code = $1',
      [code],
    );
    return result.rows[0] ? rowToMaterial(result.rows[0]) : null;
  },

  async findAll(
    filters: MaterialFilters,
  ): Promise<{ rows: Material[]; total: number }> {
    const conditions: string[] = ['1=1'];
    const params: unknown[] = [];
    let idx = 1;

    if (filters.category) {
      conditions.push(`category = $${idx++}`);
      params.push(filters.category);
    }
    if (filters.search) {
      conditions.push(`(code ILIKE $${idx} OR name ILIKE $${idx})`);
      params.push(`%${filters.search}%`);
      idx++;
    }
    if (filters.is_active !== undefined) {
      conditions.push(`is_active = $${idx++}`);
      params.push(filters.is_active);
    }

    const where = conditions.join(' AND ');

    const countResult = await db.query<{ count: string }>(
      `SELECT COUNT(*) FROM materials WHERE ${where}`,
      params,
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const offset = (filters.page - 1) * filters.limit;
    const dataResult = await db.query<MaterialRow>(
      `SELECT * FROM materials
       WHERE ${where}
       ORDER BY category ASC, code ASC
       LIMIT $${idx++} OFFSET $${idx++}`,
      [...params, filters.limit, offset],
    );

    return { rows: dataResult.rows.map(rowToMaterial), total };
  },

  async update(id: string, data: UpdateMaterialInput): Promise<Material | null> {
    const fields: string[] = [];
    const values: unknown[] = [];
    let idx = 1;

    const scalar = [
      'code', 'name', 'category', 'unit', 'rate_fils',
      'bar_length_m', 'weight_gm', 'notes',
    ] as const;

    for (const key of scalar) {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${idx++}`);
        values.push(data[key] ?? null);
      }
    }

    if (data.stock_qty !== undefined) {
      fields.push(`stock_qty = $${idx++}`);
      values.push(data.stock_qty);
    }

    if (fields.length === 0) return this.findById(id);

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const result = await db.query<MaterialRow>(
      `UPDATE materials SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values,
    );
    return result.rows[0] ? rowToMaterial(result.rows[0]) : null;
  },

  async deactivate(id: string): Promise<boolean> {
    const result = await db.query(
      `UPDATE materials SET is_active = false, updated_at = NOW() WHERE id = $1`,
      [id],
    );
    return (result.rowCount ?? 0) > 0;
  },

  // -------------------------------------------------------------------------
  // Stock management
  // -------------------------------------------------------------------------

  async adjustStock(
    materialId: string,
    data: StockAdjustmentInput,
    createdBy: string,
  ): Promise<{ material: Material; movement: StockMovement }> {
    const client = await db.connect();
    try {
      await client.query('BEGIN');

      // Lock the row and get current qty
      const lockResult = await client.query<{ stock_qty: string }>(
        'SELECT stock_qty FROM materials WHERE id = $1 FOR UPDATE',
        [materialId],
      );
      if (!lockResult.rows[0]) {
        throw new Error('Material not found');
      }

      const qtyBefore = parseFloat(lockResult.rows[0].stock_qty);
      const qtyAfter = qtyBefore + data.qty_change;

      if (qtyAfter < 0) {
        throw new Error(
          `Insufficient stock. Current: ${qtyBefore}, Requested change: ${data.qty_change}`,
        );
      }

      // Update stock
      const matResult = await client.query<MaterialRow>(
        `UPDATE materials
         SET stock_qty = $1, updated_at = NOW()
         WHERE id = $2
         RETURNING *`,
        [qtyAfter, materialId],
      );

      // Record movement
      const movResult = await client.query<StockMovement>(
        `INSERT INTO stock_movements
           (material_id, movement_type, qty_change, qty_before, qty_after, reason, reference_id, created_by)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         RETURNING *`,
        [
          materialId,
          data.movement_type,
          data.qty_change,
          qtyBefore,
          qtyAfter,
          data.reason,
          data.reference_id ?? null,
          createdBy,
        ],
      );

      await client.query('COMMIT');

      return {
        material: rowToMaterial(matResult.rows[0]),
        movement: movResult.rows[0],
      };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async getMovements(
    materialId: string,
    limit = 50,
    offset = 0,
  ): Promise<StockMovement[]> {
    const result = await db.query<StockMovement>(
      `SELECT sm.*, u.name AS created_by_name
       FROM stock_movements sm
       JOIN users u ON u.id = sm.created_by
       WHERE sm.material_id = $1
       ORDER BY sm.created_at DESC
       LIMIT $2 OFFSET $3`,
      [materialId, limit, offset],
    );
    return result.rows;
  },

  // -------------------------------------------------------------------------
  // Bulk stock deduction (called by BOM engine on production start)
  // -------------------------------------------------------------------------

  async bulkDeductStock(
    deductions: Array<{ material_id: string; qty: number; reason: string }>,
    createdBy: string,
    referenceId: string,
  ): Promise<void> {
    const client = await db.connect();
    try {
      await client.query('BEGIN');

      for (const d of deductions) {
        const lockResult = await client.query<{ stock_qty: string }>(
          'SELECT stock_qty FROM materials WHERE id = $1 FOR UPDATE',
          [d.material_id],
        );
        if (!lockResult.rows[0]) {
          throw new Error(`Material ${d.material_id} not found`);
        }

        const qtyBefore = parseFloat(lockResult.rows[0].stock_qty);
        const qtyAfter = qtyBefore - d.qty;

        if (qtyAfter < 0) {
          throw new Error(
            `Insufficient stock for material ${d.material_id}. ` +
              `Current: ${qtyBefore}, Required: ${d.qty}`,
          );
        }

        await client.query(
          `UPDATE materials SET stock_qty = $1, updated_at = NOW() WHERE id = $2`,
          [qtyAfter, d.material_id],
        );

        await client.query(
          `INSERT INTO stock_movements
             (material_id, movement_type, qty_change, qty_before, qty_after, reason, reference_id, created_by)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
          [
            d.material_id,
            StockMovementType.Out,
            -d.qty,
            qtyBefore,
            qtyAfter,
            d.reason,
            referenceId,
            createdBy,
          ],
        );
      }

      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },
};
