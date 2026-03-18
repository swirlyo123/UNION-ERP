import { db } from '../config/db';
import { Project, CreateProjectV2Input } from '@erp/shared';

interface ProjectRow {
  id: string;
  client_name: string;
  project_name: string;
  created_at: string;
  updated_at: string;
}

interface ProjectComponentRow {
  id: string;
  project_id: string;
  component_code: string;
  quantity: string;
}

export const projectRepository = {
  async findById(id: string): Promise<Project | null> {
    const projectResult = await db.query<ProjectRow>(
      'SELECT * FROM projects WHERE id = $1',
      [id],
    );
    if (!projectResult.rows[0]) return null;

    const compResult = await db.query<ProjectComponentRow>(
      'SELECT * FROM project_components WHERE project_id = $1 ORDER BY component_code',
      [id],
    );

    const row = projectResult.rows[0];
    return {
      id: row.id,
      client_name: row.client_name,
      project_name: row.project_name,
      components: compResult.rows.map((c) => ({
        id: c.id,
        project_id: c.project_id,
        component_code: c.component_code,
        quantity: parseInt(c.quantity, 10),
      })),
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  },

  async createV2(data: Pick<CreateProjectV2Input, 'client_name' | 'project_name'>): Promise<{ id: string; client_name: string; project_name: string }> {
    const result = await db.query<{ id: string; client_name: string; project_name: string }>(
      `INSERT INTO projects (client_name, project_name) VALUES ($1,$2) RETURNING id, client_name, project_name`,
      [data.client_name, data.project_name],
    );
    return result.rows[0];
  },

  async findAll(): Promise<Omit<Project, 'components'>[]> {
    const result = await db.query<ProjectRow>(
      'SELECT * FROM projects ORDER BY created_at DESC',
    );
    return result.rows.map((r) => ({
      id: r.id,
      client_name: r.client_name,
      project_name: r.project_name,
      components: [],
      created_at: r.created_at,
      updated_at: r.updated_at,
    }));
  },

  async findAllWithQuoteCount(): Promise<Array<{
    id: string;
    client_name: string;
    project_name: string;
    quote_count: number;
    created_at: string;
    updated_at: string;
  }>> {
    const result = await db.query<ProjectRow & { quote_count: string }>(
      `SELECT p.*, COUNT(q.id)::int AS quote_count
       FROM projects p
       LEFT JOIN quotations q ON q.project_id = p.id
       GROUP BY p.id
       ORDER BY p.created_at DESC`,
    );
    return result.rows.map((r) => ({
      id: r.id,
      client_name: r.client_name,
      project_name: r.project_name,
      quote_count: parseInt((r as unknown as { quote_count: string }).quote_count ?? '0', 10),
      created_at: r.created_at,
      updated_at: r.updated_at,
    }));
  },
};
