import { db } from '../config/db';
import { Template, CreateTemplateInput } from '@erp/shared';

interface TemplateRow {
  id: string;
  code: string;
  name: string;
  parent_code: string | null;
  design_type: string;
  panel_count: string;
  default_width_mm: string;
  default_height_mm: string;
  system: string | null;
  layout_json: Record<string, unknown> | null;
  is_base: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

function rowToTemplate(row: TemplateRow): Template {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    parent_code: row.parent_code,
    design_type: row.design_type as Template['design_type'],
    panel_count: parseInt(row.panel_count, 10),
    default_width_mm: parseInt(row.default_width_mm, 10),
    default_height_mm: parseInt(row.default_height_mm, 10),
    system: row.system,
    layout_json: row.layout_json,
    is_base: row.is_base,
    is_active: row.is_active,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export const templateRepository = {
  async findAll(activeOnly = true): Promise<Template[]> {
    const result = await db.query<TemplateRow>(
      `SELECT * FROM templates
       ${activeOnly ? 'WHERE is_active = true' : ''}
       ORDER BY is_base DESC, design_type ASC, code ASC`,
    );
    return result.rows.map(rowToTemplate);
  },

  async findById(id: string): Promise<Template | null> {
    const result = await db.query<TemplateRow>(
      'SELECT * FROM templates WHERE id = $1',
      [id],
    );
    return result.rows[0] ? rowToTemplate(result.rows[0]) : null;
  },

  async findByCode(code: string): Promise<Template | null> {
    const result = await db.query<TemplateRow>(
      'SELECT * FROM templates WHERE code = $1',
      [code],
    );
    return result.rows[0] ? rowToTemplate(result.rows[0]) : null;
  },

  async create(data: CreateTemplateInput): Promise<Template> {
    const result = await db.query<TemplateRow>(
      `INSERT INTO templates
         (code, name, parent_code, design_type, panel_count,
          default_width_mm, default_height_mm, system, layout_json, is_base)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,false)
       RETURNING *`,
      [
        data.code,
        data.name,
        data.parent_code ?? null,
        data.design_type,
        data.panel_count,
        data.default_width_mm,
        data.default_height_mm,
        data.system ?? null,
        data.layout_json ? JSON.stringify(data.layout_json) : null,
      ],
    );
    return rowToTemplate(result.rows[0]);
  },
};
