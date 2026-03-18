import { db } from '../config/db';
import { CustomItem, CreateCustomItemInput } from '@erp/shared';

interface CustomItemRow {
  id: string;
  name: string;
  description: string | null;
  rate_fils: number;
  unit: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const customItemRepository = {
  async findAll(activeOnly = true): Promise<CustomItem[]> {
    const result = await db.query<CustomItemRow>(
      `SELECT * FROM custom_items
       ${activeOnly ? 'WHERE is_active = true' : ''}
       ORDER BY name ASC`,
    );
    return result.rows;
  },

  async findById(id: string): Promise<CustomItem | null> {
    const result = await db.query<CustomItemRow>(
      'SELECT * FROM custom_items WHERE id = $1',
      [id],
    );
    return result.rows[0] ?? null;
  },

  async create(data: CreateCustomItemInput): Promise<CustomItem> {
    const result = await db.query<CustomItemRow>(
      `INSERT INTO custom_items (name, description, rate_fils, unit)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [data.name, data.description ?? null, data.rate_fils, data.unit],
    );
    return result.rows[0];
  },
};
