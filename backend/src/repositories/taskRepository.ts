import { db } from '../config/db';
import {
  TaskStatus,
  TaskPriority,
  ReminderChannel,
  CreateTaskInput,
  TaskFilters,
} from '@erp/shared';

export interface TaskRow {
  id: string;
  title: string;
  description: string | null;
  purpose: string | null;
  project_division: string | null;
  category: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  assigned_by: string;
  start_date: string | null;
  due_date: string | null;
  remarks: string | null;
  attachments: string[];
  created_at: string;
  updated_at: string;
  // Joined fields
  assigned_by_name?: string;
  assignee_ids?: string[];
  assignee_names?: string[];
}

export interface ReminderRow {
  id: string;
  task_id: string;
  remind_at: string;
  channel: ReminderChannel;
  sent_at: string | null;
  created_at: string;
}

export interface CommentRow {
  id: string;
  task_id: string;
  user_id: string;
  user_name: string;
  content: string;
  created_at: string;
}

export interface CreateTaskData extends CreateTaskInput {
  assigned_by: string;
}

export const taskRepository = {
  async create(data: CreateTaskData): Promise<TaskRow> {
    const client = await db.connect();
    try {
      await client.query('BEGIN');

      const taskResult = await client.query<TaskRow>(
        `INSERT INTO tasks
          (title, description, purpose, project_division, category, priority, status,
           assigned_by, start_date, due_date, remarks)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
         RETURNING *`,
        [
          data.title,
          data.description ?? null,
          data.purpose ?? null,
          data.project_division ?? null,
          data.category ?? null,
          data.priority,
          data.status,
          data.assigned_by,
          data.start_date ?? null,
          data.due_date ?? null,
          data.remarks ?? null,
        ],
      );

      const task = taskResult.rows[0];

      // Insert assignees
      for (const userId of data.assignee_ids) {
        await client.query(
          'INSERT INTO task_assignees (task_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [task.id, userId],
        );
      }

      // Insert reminders
      if (data.reminders?.length) {
        for (const r of data.reminders) {
          await client.query(
            'INSERT INTO task_reminders (task_id, remind_at, channel) VALUES ($1, $2, $3)',
            [task.id, r.remind_at, r.channel],
          );
        }
      }

      await client.query('COMMIT');
      return task;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async findById(id: string): Promise<TaskRow | null> {
    const result = await db.query<TaskRow>(
      `SELECT t.*,
              u.name AS assigned_by_name,
              ARRAY_AGG(DISTINCT ta.user_id) FILTER (WHERE ta.user_id IS NOT NULL) AS assignee_ids,
              ARRAY_AGG(DISTINCT au.name)    FILTER (WHERE au.name IS NOT NULL)    AS assignee_names
       FROM tasks t
       LEFT JOIN users u  ON u.id = t.assigned_by
       LEFT JOIN task_assignees ta ON ta.task_id = t.id
       LEFT JOIN users au ON au.id = ta.user_id
       WHERE t.id = $1
       GROUP BY t.id, u.name`,
      [id],
    );
    return result.rows[0] ?? null;
  },

  async findAll(
    filters: TaskFilters,
    viewerUserId: string,
    myTasksOnly = false,
  ): Promise<{ rows: TaskRow[]; total: number }> {
    const conditions: string[] = ['1=1'];
    const params: unknown[] = [];
    let idx = 1;

    if (myTasksOnly) {
      conditions.push(
        `EXISTS (SELECT 1 FROM task_assignees ta WHERE ta.task_id = t.id AND ta.user_id = $${idx++})`,
      );
      params.push(viewerUserId);
    }

    if (filters.status) {
      conditions.push(`t.status = $${idx++}`);
      params.push(filters.status);
    }
    if (filters.priority) {
      conditions.push(`t.priority = $${idx++}`);
      params.push(filters.priority);
    }
    if (filters.assignee_id) {
      conditions.push(
        `EXISTS (SELECT 1 FROM task_assignees ta WHERE ta.task_id = t.id AND ta.user_id = $${idx++})`,
      );
      params.push(filters.assignee_id);
    }
    if (filters.search) {
      conditions.push(
        `(t.title ILIKE $${idx} OR t.description ILIKE $${idx} OR t.project_division ILIKE $${idx})`,
      );
      params.push(`%${filters.search}%`);
      idx++;
    }
    if (filters.from_date) {
      conditions.push(`t.due_date >= $${idx++}`);
      params.push(filters.from_date);
    }
    if (filters.to_date) {
      conditions.push(`t.due_date <= $${idx++}`);
      params.push(filters.to_date);
    }

    const where = conditions.join(' AND ');

    const countResult = await db.query<{ count: string }>(
      `SELECT COUNT(*) FROM tasks t WHERE ${where}`,
      params,
    );
    const total = parseInt(countResult.rows[0].count, 10);

    const offset = (filters.page - 1) * filters.limit;
    const dataResult = await db.query<TaskRow>(
      `SELECT t.*,
              u.name AS assigned_by_name,
              ARRAY_AGG(DISTINCT ta.user_id) FILTER (WHERE ta.user_id IS NOT NULL) AS assignee_ids,
              ARRAY_AGG(DISTINCT au.name)    FILTER (WHERE au.name IS NOT NULL)    AS assignee_names
       FROM tasks t
       LEFT JOIN users u ON u.id = t.assigned_by
       LEFT JOIN task_assignees ta ON ta.task_id = t.id
       LEFT JOIN users au ON au.id = ta.user_id
       WHERE ${where}
       GROUP BY t.id, u.name
       ORDER BY
         CASE t.priority WHEN 'urgent' THEN 1 WHEN 'high' THEN 2 WHEN 'medium' THEN 3 ELSE 4 END,
         t.due_date ASC NULLS LAST,
         t.created_at DESC
       LIMIT $${idx++} OFFSET $${idx++}`,
      [...params, filters.limit, offset],
    );

    return { rows: dataResult.rows, total };
  },

  async update(id: string, data: Partial<CreateTaskData>): Promise<TaskRow | null> {
    const client = await db.connect();
    try {
      await client.query('BEGIN');

      const fields: string[] = [];
      const values: unknown[] = [];
      let idx = 1;

      const scalar = [
        'title', 'description', 'purpose', 'project_division', 'category',
        'priority', 'status', 'start_date', 'due_date', 'remarks',
      ] as const;

      for (const key of scalar) {
        if (data[key] !== undefined) {
          fields.push(`${key} = $${idx++}`);
          values.push(data[key] ?? null);
        }
      }

      if (fields.length > 0) {
        fields.push(`updated_at = NOW()`);
        values.push(id);
        const result = await client.query<TaskRow>(
          `UPDATE tasks SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
          values,
        );
        if (!result.rows[0]) {
          await client.query('ROLLBACK');
          return null;
        }
      }

      if (data.assignee_ids !== undefined) {
        await client.query('DELETE FROM task_assignees WHERE task_id = $1', [id]);
        for (const userId of data.assignee_ids) {
          await client.query(
            'INSERT INTO task_assignees (task_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
            [id, userId],
          );
        }
      }

      if (data.reminders !== undefined) {
        await client.query('DELETE FROM task_reminders WHERE task_id = $1 AND sent_at IS NULL', [id]);
        for (const r of data.reminders) {
          await client.query(
            'INSERT INTO task_reminders (task_id, remind_at, channel) VALUES ($1, $2, $3)',
            [id, r.remind_at, r.channel],
          );
        }
      }

      await client.query('COMMIT');
      return this.findById(id);
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  },

  async updateStatus(id: string, status: TaskStatus): Promise<TaskRow | null> {
    const result = await db.query<TaskRow>(
      `UPDATE tasks SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`,
      [status, id],
    );
    return result.rows[0] ?? null;
  },

  async delete(id: string): Promise<boolean> {
    const result = await db.query('DELETE FROM tasks WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  },

  // --- Comments ---

  async addComment(taskId: string, userId: string, content: string): Promise<CommentRow> {
    const ins = await db.query<{ id: string }>(
      `INSERT INTO task_comments (task_id, user_id, content) VALUES ($1, $2, $3) RETURNING id`,
      [taskId, userId, content],
    );
    return (await this.getCommentById(ins.rows[0].id)) as CommentRow;
  },

  async getCommentById(id: string): Promise<CommentRow | null> {
    const result = await db.query<CommentRow>(
      `SELECT tc.*, u.name AS user_name
       FROM task_comments tc
       JOIN users u ON u.id = tc.user_id
       WHERE tc.id = $1`,
      [id],
    );
    return result.rows[0] ?? null;
  },

  async getComments(taskId: string): Promise<CommentRow[]> {
    const result = await db.query<CommentRow>(
      `SELECT tc.*, u.name AS user_name
       FROM task_comments tc
       JOIN users u ON u.id = tc.user_id
       WHERE tc.task_id = $1
       ORDER BY tc.created_at ASC`,
      [taskId],
    );
    return result.rows;
  },

  // --- Reminders ---

  async addReminder(
    taskId: string,
    remind_at: string,
    channel: ReminderChannel,
  ): Promise<ReminderRow> {
    const result = await db.query<ReminderRow>(
      `INSERT INTO task_reminders (task_id, remind_at, channel) VALUES ($1, $2, $3) RETURNING *`,
      [taskId, remind_at, channel],
    );
    return result.rows[0];
  },

  async deleteReminder(reminderId: string): Promise<boolean> {
    const result = await db.query(
      'DELETE FROM task_reminders WHERE id = $1 AND sent_at IS NULL',
      [reminderId],
    );
    return (result.rowCount ?? 0) > 0;
  },

  async getReminders(taskId: string): Promise<ReminderRow[]> {
    const result = await db.query<ReminderRow>(
      `SELECT * FROM task_reminders WHERE task_id = $1 ORDER BY remind_at ASC`,
      [taskId],
    );
    return result.rows;
  },

  // --- BullMQ helpers ---

  async markOverdue(): Promise<number> {
    const result = await db.query(
      `UPDATE tasks
       SET status = 'overdue', updated_at = NOW()
       WHERE due_date < CURRENT_DATE
         AND status IN ('pending', 'in_progress')`,
    );
    return result.rowCount ?? 0;
  },

  async getPendingReminders(): Promise<(ReminderRow & { task_title: string; assignee_phones: string[] })[]> {
    const result = await db.query<ReminderRow & { task_title: string; assignee_phones: string[] }>(
      `SELECT tr.*,
              t.title AS task_title,
              ARRAY_AGG(u.phone) AS assignee_phones
       FROM task_reminders tr
       JOIN tasks t ON t.id = tr.task_id
       JOIN task_assignees ta ON ta.task_id = t.id
       JOIN users u ON u.id = ta.user_id
       WHERE tr.remind_at <= NOW()
         AND tr.sent_at IS NULL
       GROUP BY tr.id, t.title`,
    );
    return result.rows;
  },

  async markReminderSent(reminderId: string): Promise<void> {
    await db.query(
      `UPDATE task_reminders SET sent_at = NOW() WHERE id = $1`,
      [reminderId],
    );
  },
};
