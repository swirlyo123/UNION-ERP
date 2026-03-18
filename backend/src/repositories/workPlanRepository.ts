import { db } from '../config/db';
import {
  WorkPlanStatusType,
  EodRowStatusType,
  ApprovalRoleType,
  CreateWorkPlanInput,
  UpdateWorkPlanInput,
  WorkPlanRowInput,
  UpdateRowActualInput,
  SignApprovalInput,
  WorkPlanFilters,
} from '@erp/shared';

export interface WorkPlanRow {
  id: string;
  date: string;
  project_name: string;
  start_time: string;
  prepared_by: string;
  prepared_by_name?: string;
  status: WorkPlanStatusType;
  created_at: string;
  updated_at: string;
}

export interface WorkPlanRowItem {
  id: string;
  work_plan_id: string;
  row_number: number;
  mark: string | null;
  villas_target: number | null;
  item_description: string;
  work_sequence: string | null;
  has_cutting: boolean;
  has_milling: boolean;
  fabrication_qty: string | null;
  has_louver_fixing: boolean;
  planned_qty: string | null;
  scheduled_time: string | null;
  actual_output: string | null;
  eod_status: EodRowStatusType | null;
  pushed_to_date: string | null;
  remarks: string | null;
  assigned_to: string | null;
  assigned_to_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface WorkPlanApproval {
  id: string;
  work_plan_id: string;
  approver_role: ApprovalRoleType;
  approver_name: string;
  approver_id: string | null;
  status: 'pending' | 'signed';
  signed_at: string | null;
  created_at: string;
}

export interface WorkPlanDetail extends WorkPlanRow {
  rows: WorkPlanRowItem[];
  approvals: WorkPlanApproval[];
}

export const workPlanRepository = {
  async list(
    filters: WorkPlanFilters,
  ): Promise<{ data: WorkPlanRow[]; total: number }> {
    const conditions: string[] = [];
    const values: unknown[] = [];
    let idx = 1;

    if (filters.status) {
      conditions.push(`wp.status = $${idx++}`);
      values.push(filters.status);
    }
    if (filters.from_date) {
      conditions.push(`wp.date >= $${idx++}`);
      values.push(filters.from_date);
    }
    if (filters.to_date) {
      conditions.push(`wp.date <= $${idx++}`);
      values.push(filters.to_date);
    }
    if (filters.project_name) {
      conditions.push(`wp.project_name ILIKE $${idx++}`);
      values.push(`%${filters.project_name}%`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (filters.page - 1) * filters.limit;

    const countRes = await db.query<{ count: string }>(
      `SELECT COUNT(*) FROM work_plans wp ${where}`,
      values,
    );
    const total = parseInt(countRes.rows[0].count, 10);

    const dataRes = await db.query<WorkPlanRow>(
      `SELECT wp.*, u.name AS prepared_by_name
       FROM work_plans wp
       LEFT JOIN users u ON u.id = wp.prepared_by
       ${where}
       ORDER BY wp.date DESC, wp.created_at DESC
       LIMIT $${idx++} OFFSET $${idx++}`,
      [...values, filters.limit, offset],
    );

    return { data: dataRes.rows, total };
  },

  async findById(id: string): Promise<WorkPlanDetail | null> {
    const wpRes = await db.query<WorkPlanRow>(
      `SELECT wp.*, u.name AS prepared_by_name
       FROM work_plans wp
       LEFT JOIN users u ON u.id = wp.prepared_by
       WHERE wp.id = $1`,
      [id],
    );
    if (!wpRes.rows.length) return null;

    const rowsRes = await db.query<WorkPlanRowItem>(
      `SELECT r.*, u.name AS assigned_to_name
       FROM work_plan_rows r
       LEFT JOIN users u ON u.id = r.assigned_to
       WHERE r.work_plan_id = $1
       ORDER BY r.row_number`,
      [id],
    );

    const approvalsRes = await db.query<WorkPlanApproval>(
      `SELECT * FROM work_plan_approvals WHERE work_plan_id = $1 ORDER BY created_at`,
      [id],
    );

    return {
      ...wpRes.rows[0],
      rows: rowsRes.rows,
      approvals: approvalsRes.rows,
    };
  },

  async create(data: CreateWorkPlanInput, preparedBy: string): Promise<WorkPlanDetail> {
    const client = await db.connect();
    try {
      await client.query('BEGIN');

      const wpRes = await client.query<WorkPlanRow>(
        `INSERT INTO work_plans (date, project_name, start_time, prepared_by)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [data.date, data.project_name, data.start_time ?? '07:00', preparedBy],
      );
      const wp = wpRes.rows[0];

      const rows: WorkPlanRowItem[] = [];
      if (data.rows?.length) {
        for (const row of data.rows) {
          const r = await client.query<WorkPlanRowItem>(
            `INSERT INTO work_plan_rows
               (work_plan_id, row_number, mark, villas_target, item_description, work_sequence,
                has_cutting, has_milling, fabrication_qty, has_louver_fixing,
                planned_qty, scheduled_time, remarks, assigned_to)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
             RETURNING *`,
            [
              wp.id,
              row.row_number,
              row.mark ?? null,
              row.villas_target ?? null,
              row.item_description,
              row.work_sequence ?? null,
              row.has_cutting ?? false,
              row.has_milling ?? false,
              row.fabrication_qty ?? null,
              row.has_louver_fixing ?? false,
              row.planned_qty ?? null,
              row.scheduled_time ?? null,
              row.remarks ?? null,
              row.assigned_to ?? null,
            ],
          );
          rows.push(r.rows[0]);
        }
      }

      await client.query('COMMIT');
      return { ...wp, rows, approvals: [] };
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async update(id: string, data: UpdateWorkPlanInput): Promise<WorkPlanRow | null> {
    const sets: string[] = [];
    const values: unknown[] = [];
    let idx = 1;

    if (data.date !== undefined) { sets.push(`date = $${idx++}`); values.push(data.date); }
    if (data.project_name !== undefined) { sets.push(`project_name = $${idx++}`); values.push(data.project_name); }
    if (data.start_time !== undefined) { sets.push(`start_time = $${idx++}`); values.push(data.start_time); }
    if (data.status !== undefined) { sets.push(`status = $${idx++}`); values.push(data.status); }

    if (!sets.length) return this.findById(id).then((d) => d ?? null);

    sets.push(`updated_at = NOW()`);
    values.push(id);

    const res = await db.query<WorkPlanRow>(
      `UPDATE work_plans SET ${sets.join(', ')} WHERE id = $${idx} RETURNING *`,
      values,
    );
    return res.rows[0] ?? null;
  },

  async upsertRows(workPlanId: string, rows: WorkPlanRowInput[]): Promise<WorkPlanRowItem[]> {
    const client = await db.connect();
    try {
      await client.query('BEGIN');
      await client.query('DELETE FROM work_plan_rows WHERE work_plan_id = $1', [workPlanId]);

      const result: WorkPlanRowItem[] = [];
      for (const row of rows) {
        const r = await client.query<WorkPlanRowItem>(
          `INSERT INTO work_plan_rows
             (work_plan_id, row_number, mark, villas_target, item_description, work_sequence,
              has_cutting, has_milling, fabrication_qty, has_louver_fixing,
              planned_qty, scheduled_time, remarks, assigned_to)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
           RETURNING *`,
          [
            workPlanId,
            row.row_number,
            row.mark ?? null,
            row.villas_target ?? null,
            row.item_description,
            row.work_sequence ?? null,
            row.has_cutting ?? false,
            row.has_milling ?? false,
            row.fabrication_qty ?? null,
            row.has_louver_fixing ?? false,
            row.planned_qty ?? null,
            row.scheduled_time ?? null,
            row.remarks ?? null,
            row.assigned_to ?? null,
          ],
        );
        result.push(r.rows[0]);
      }

      await client.query('COMMIT');
      return result;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async updateRowActual(rowId: string, data: UpdateRowActualInput): Promise<WorkPlanRowItem | null> {
    const sets: string[] = [];
    const values: unknown[] = [];
    let idx = 1;

    if (data.actual_output !== undefined) { sets.push(`actual_output = $${idx++}`); values.push(data.actual_output); }
    if (data.eod_status !== undefined) { sets.push(`eod_status = $${idx++}`); values.push(data.eod_status); }
    if (data.pushed_to_date !== undefined) { sets.push(`pushed_to_date = $${idx++}`); values.push(data.pushed_to_date); }
    if (data.remarks !== undefined) { sets.push(`remarks = $${idx++}`); values.push(data.remarks); }

    if (!sets.length) return null;
    sets.push(`updated_at = NOW()`);
    values.push(rowId);

    const res = await db.query<WorkPlanRowItem>(
      `UPDATE work_plan_rows SET ${sets.join(', ')} WHERE id = $${idx} RETURNING *`,
      values,
    );
    return res.rows[0] ?? null;
  },

  async sign(workPlanId: string, data: SignApprovalInput): Promise<WorkPlanApproval> {
    // Upsert: if row for this role exists update it, else insert
    const existing = await db.query<WorkPlanApproval>(
      `SELECT * FROM work_plan_approvals WHERE work_plan_id = $1 AND approver_role = $2`,
      [workPlanId, data.approver_role],
    );

    if (existing.rows.length) {
      const res = await db.query<WorkPlanApproval>(
        `UPDATE work_plan_approvals
         SET status = 'signed', approver_name = $1, approver_id = $2, signed_at = NOW()
         WHERE work_plan_id = $3 AND approver_role = $4
         RETURNING *`,
        [data.approver_name, data.approver_id ?? null, workPlanId, data.approver_role],
      );
      return res.rows[0];
    }

    const res = await db.query<WorkPlanApproval>(
      `INSERT INTO work_plan_approvals (work_plan_id, approver_role, approver_name, approver_id, status, signed_at)
       VALUES ($1, $2, $3, $4, 'signed', NOW())
       RETURNING *`,
      [workPlanId, data.approver_role, data.approver_name, data.approver_id ?? null],
    );
    return res.rows[0];
  },

  async delete(id: string): Promise<void> {
    await db.query('DELETE FROM work_plans WHERE id = $1', [id]);
  },
};
