import { db } from '../config/db';
import { LibraryItem, LibraryItemMaterial } from '@erp/shared';
import { CreateItemInput, AddItemMaterialInput } from '@erp/shared';

interface ItemRow {
  id: string;
  name: string;
  category: string;
  base_template_code: string | null;
  total_cost_fils: number;
  created_at: string;
  updated_at: string;
}

interface ItemMaterialRow {
  id: string;
  item_id: string;
  material_code: string;
  material_name: string | null;
  quantity: string;
  unit_rate_fils: number;
  total_cost_fils: number;
}

function rowToMaterial(row: ItemMaterialRow): LibraryItemMaterial {
  return {
    id: row.id,
    item_id: row.item_id,
    material_code: row.material_code,
    material_name: row.material_name,
    quantity: parseFloat(row.quantity),
    unit_rate_fils: row.unit_rate_fils,
    total_cost_fils: row.total_cost_fils,
  };
}

export const itemRepository = {
  async create(data: CreateItemInput): Promise<LibraryItem> {
    const result = await db.query<ItemRow>(
      `INSERT INTO items (name, category, base_template_code)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [data.name, data.category ?? 'custom', data.base_template_code ?? null],
    );
    return { ...result.rows[0], materials: [] };
  },

  async findAll(): Promise<LibraryItem[]> {
    const items = await db.query<ItemRow>(
      `SELECT * FROM items ORDER BY created_at DESC`,
    );
    if (items.rows.length === 0) return [];

    const ids = items.rows.map((r) => r.id);
    const mats = await db.query<ItemMaterialRow>(
      `SELECT im.*, m.name AS material_name
       FROM item_materials im
       LEFT JOIN materials m ON m.code = im.material_code
       WHERE im.item_id = ANY($1)
       ORDER BY im.item_id, im.material_code`,
      [ids],
    );

    const matsByItem = new Map<string, LibraryItemMaterial[]>();
    for (const row of mats.rows) {
      const list = matsByItem.get(row.item_id) ?? [];
      list.push(rowToMaterial(row));
      matsByItem.set(row.item_id, list);
    }

    return items.rows.map((r) => ({ ...r, materials: matsByItem.get(r.id) ?? [] }));
  },

  async findById(id: string): Promise<LibraryItem | null> {
    const result = await db.query<ItemRow>(
      `SELECT * FROM items WHERE id = $1`,
      [id],
    );
    if (!result.rows[0]) return null;

    const mats = await db.query<ItemMaterialRow>(
      `SELECT im.*, m.name AS material_name
       FROM item_materials im
       LEFT JOIN materials m ON m.code = im.material_code
       WHERE im.item_id = $1
       ORDER BY im.material_code`,
      [id],
    );

    return { ...result.rows[0], materials: mats.rows.map(rowToMaterial) };
  },

  async addMaterial(
    itemId: string,
    data: AddItemMaterialInput,
    unitRateFils: number,
  ): Promise<LibraryItemMaterial> {
    const total = Math.round(data.quantity * unitRateFils);

    // Upsert: if material already on item, update quantity
    const result = await db.query<ItemMaterialRow>(
      `INSERT INTO item_materials (item_id, material_code, quantity, unit_rate_fils, total_cost_fils)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (item_id, material_code)
       DO UPDATE SET
         quantity        = EXCLUDED.quantity,
         unit_rate_fils  = EXCLUDED.unit_rate_fils,
         total_cost_fils = EXCLUDED.total_cost_fils
       RETURNING *`,
      [itemId, data.material_code, data.quantity, unitRateFils, total],
    );

    const row = result.rows[0];
    const nameRow = await db.query<{ name: string | null }>(
      `SELECT name FROM materials WHERE code = $1`,
      [data.material_code],
    );

    return { ...rowToMaterial(row), material_name: nameRow.rows[0]?.name ?? null };
  },

  async removeMaterial(itemId: string, materialCode: string): Promise<boolean> {
    const result = await db.query(
      `DELETE FROM item_materials WHERE item_id = $1 AND material_code = $2`,
      [itemId, materialCode],
    );
    return (result.rowCount ?? 0) > 0;
  },

  async recalculate(itemId: string): Promise<number> {
    const result = await db.query<{ total: string }>(
      `UPDATE items
       SET total_cost_fils = (
         SELECT COALESCE(SUM(total_cost_fils), 0)
         FROM item_materials
         WHERE item_id = $1
       ), updated_at = NOW()
       WHERE id = $1
       RETURNING total_cost_fils AS total`,
      [itemId],
    );
    return parseInt(result.rows[0]?.total ?? '0', 10);
  },

  async delete(id: string): Promise<boolean> {
    const result = await db.query(`DELETE FROM items WHERE id = $1`, [id]);
    return (result.rowCount ?? 0) > 0;
  },
};
