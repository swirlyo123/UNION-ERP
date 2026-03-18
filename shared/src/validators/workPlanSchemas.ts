import { z } from 'zod';

export const WorkPlanStatusEnum = z.enum(['draft', 'submitted', 'approved']);
export const EodRowStatusEnum = z.enum(['done', 'partial', 'not_done']);
export const ApprovalRoleEnum = z.enum(['preparer', 'supervisor', 'manager', 'hr']);
export const ApprovalStatusEnum = z.enum(['pending', 'signed']);

export type WorkPlanStatusType = z.infer<typeof WorkPlanStatusEnum>;
export type EodRowStatusType = z.infer<typeof EodRowStatusEnum>;
export type ApprovalRoleType = z.infer<typeof ApprovalRoleEnum>;
export type ApprovalStatusType = z.infer<typeof ApprovalStatusEnum>;

const WorkPlanRowInput = z.object({
  row_number: z.number().int().min(1),
  mark: z.string().max(100).optional(),
  villas_target: z.number().int().min(0).optional(),
  item_description: z.string().min(1).max(255),
  work_sequence: z.string().max(255).optional(),
  has_cutting: z.boolean().default(false),
  has_milling: z.boolean().default(false),
  fabrication_qty: z.string().max(50).optional(),
  has_louver_fixing: z.boolean().default(false),
  planned_qty: z.string().max(50).optional(),
  scheduled_time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, 'scheduled_time must be HH:MM')
    .optional(),
  remarks: z.string().optional(),
  assigned_to: z.string().uuid().optional(),
});

export const CreateWorkPlanSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be YYYY-MM-DD'),
  project_name: z.string().min(1).max(200),
  start_time: z
    .string()
    .regex(/^\d{2}:\d{2}$/, 'start_time must be HH:MM')
    .default('07:00'),
  rows: z.array(WorkPlanRowInput).optional(),
});

export const UpdateWorkPlanSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  project_name: z.string().min(1).max(200).optional(),
  start_time: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  status: WorkPlanStatusEnum.optional(),
});

export const UpsertWorkPlanRowsSchema = z.object({
  rows: z.array(WorkPlanRowInput),
});

export const UpdateRowActualSchema = z.object({
  actual_output: z.string().max(50).optional(),
  eod_status: EodRowStatusEnum.optional(),
  pushed_to_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  remarks: z.string().optional(),
});

export const SignApprovalSchema = z.object({
  approver_role: ApprovalRoleEnum,
  approver_name: z.string().min(1).max(200),
  approver_id: z.string().uuid().optional(),
});

export const WorkPlanFiltersSchema = z.object({
  status: WorkPlanStatusEnum.optional(),
  from_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  to_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  project_name: z.string().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(200).default(50),
});

export type CreateWorkPlanInput = z.infer<typeof CreateWorkPlanSchema>;
export type UpdateWorkPlanInput = z.infer<typeof UpdateWorkPlanSchema>;
export type WorkPlanRowInput = z.infer<typeof WorkPlanRowInput>;
export type UpdateRowActualInput = z.infer<typeof UpdateRowActualSchema>;
export type SignApprovalInput = z.infer<typeof SignApprovalSchema>;
export type WorkPlanFilters = z.infer<typeof WorkPlanFiltersSchema>;
