import { db } from '../config/db';
import { User, UserRole, LanguagePref } from '@erp/shared';

export interface CreateUserData {
  name: string;
  phone: string;
  email?: string | null;
  role: UserRole;
  language_pref?: LanguagePref;
}

export interface UpdateUserData {
  name?: string;
  email?: string | null;
  role?: UserRole;
  language_pref?: LanguagePref;
  is_active?: boolean;
}

export const userRepository = {
  async findByPhone(phone: string): Promise<User | null> {
    const result = await db.query<User>(
      'SELECT * FROM users WHERE phone = $1 AND is_active = true LIMIT 1',
      [phone],
    );
    return result.rows[0] ?? null;
  },

  async findById(id: string): Promise<User | null> {
    const result = await db.query<User>('SELECT * FROM users WHERE id = $1 LIMIT 1', [id]);
    return result.rows[0] ?? null;
  },

  async create(data: CreateUserData): Promise<User> {
    const result = await db.query<User>(
      `INSERT INTO users (id, name, phone, email, role, language_pref, is_active)
       VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, true)
       RETURNING *`,
      [data.name, data.phone, data.email ?? null, data.role, data.language_pref ?? LanguagePref.En],
    );
    return result.rows[0];
  },

  async update(id: string, data: UpdateUserData): Promise<User | null> {
    const fields: string[] = [];
    const values: unknown[] = [];
    let idx = 1;

    if (data.name !== undefined) {
      fields.push(`name = $${idx++}`);
      values.push(data.name);
    }
    if (data.email !== undefined) {
      fields.push(`email = $${idx++}`);
      values.push(data.email);
    }
    if (data.role !== undefined) {
      fields.push(`role = $${idx++}`);
      values.push(data.role);
    }
    if (data.language_pref !== undefined) {
      fields.push(`language_pref = $${idx++}`);
      values.push(data.language_pref);
    }
    if (data.is_active !== undefined) {
      fields.push(`is_active = $${idx++}`);
      values.push(data.is_active);
    }

    if (fields.length === 0) return this.findById(id);

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const result = await db.query<User>(
      `UPDATE users SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
      values,
    );
    return result.rows[0] ?? null;
  },
};
