import { z } from 'zod';

export const TaskPriority = z.enum(['urgent', 'high', 'medium', 'low']);
export const TaskStatus = z.enum(['pending', 'in_progress', 'done', 'overdue']);
export const ReminderChannel = z.enum(['whatsapp', 'email', 'sms']);

export type TaskPriority = z.infer<typeof TaskPriority>;
export type TaskStatus = z.infer<typeof TaskStatus>;
export type ReminderChannel = z.infer<typeof ReminderChannel>;

const ReminderInput = z.object({
  remind_at: z.string().datetime({ message: 'remind_at must be ISO 8601 datetime' }),
  channel: ReminderChannel,
});

export const CreateTaskSchema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().optional(),
  purpose: z.string().optional(),
  project_division: z.string().max(100).optional(),
  category: z.string().max(100).optional(),
  priority: TaskPriority.default('medium'),
  status: TaskStatus.default('pending'),
  assignee_ids: z.array(z.string().uuid()).min(1, 'At least one assignee required'),
  start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'start_date must be YYYY-MM-DD').optional(),
  due_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'due_date must be YYYY-MM-DD').optional(),
  remarks: z.string().optional(),
  reminders: z.array(ReminderInput).optional(),
});

export const UpdateTaskSchema = CreateTaskSchema.partial();

export const UpdateTaskStatusSchema = z.object({
  status: TaskStatus,
});

export const TaskFiltersSchema = z.object({
  status: TaskStatus.optional(),
  priority: TaskPriority.optional(),
  assignee_id: z.string().uuid().optional(),
  search: z.string().optional(),
  from_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  to_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(200).default(50),
});

export const CreateCommentSchema = z.object({
  content: z.string().min(1).max(5000),
});

export const CreateReminderSchema = ReminderInput;

export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
export type TaskFilters = z.infer<typeof TaskFiltersSchema>;
export type CreateCommentInput = z.infer<typeof CreateCommentSchema>;
export type CreateReminderInput = z.infer<typeof CreateReminderSchema>;
