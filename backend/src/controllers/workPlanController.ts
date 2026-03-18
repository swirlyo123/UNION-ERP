import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../middleware/errorHandler';
import { workPlanRepository } from '../repositories/workPlanRepository';
import {
  CreateWorkPlanSchema,
  UpdateWorkPlanSchema,
  UpsertWorkPlanRowsSchema,
  UpdateRowActualSchema,
  SignApprovalSchema,
  WorkPlanFiltersSchema,
} from '@erp/shared';

const DEV_USER_ID = '00000000-0000-0000-0000-000000000001';

function resolveUserId(req: Request): string {
  return (req as Request & { user?: { id: string } }).user?.id ?? DEV_USER_ID;
}

export async function listWorkPlans(req: Request, res: Response, next: NextFunction) {
  try {
    const filters = WorkPlanFiltersSchema.parse(req.query);
    const { data, total } = await workPlanRepository.list(filters);
    res.json({
      data,
      meta: {
        total,
        page: filters.page,
        limit: filters.limit,
        pages: Math.ceil(total / filters.limit),
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getWorkPlan(req: Request, res: Response, next: NextFunction) {
  try {
    const plan = await workPlanRepository.findById(req.params.id);
    if (!plan) throw new ApiError(404, 'Work plan not found');
    res.json(plan);
  } catch (err) {
    next(err);
  }
}

export async function createWorkPlan(req: Request, res: Response, next: NextFunction) {
  try {
    const data = CreateWorkPlanSchema.parse(req.body);
    const userId = resolveUserId(req);
    const plan = await workPlanRepository.create(data, userId);
    res.status(201).json(plan);
  } catch (err) {
    next(err);
  }
}

export async function updateWorkPlan(req: Request, res: Response, next: NextFunction) {
  try {
    const data = UpdateWorkPlanSchema.parse(req.body);
    const plan = await workPlanRepository.update(req.params.id, data);
    if (!plan) throw new ApiError(404, 'Work plan not found');
    res.json(plan);
  } catch (err) {
    next(err);
  }
}

export async function upsertRows(req: Request, res: Response, next: NextFunction) {
  try {
    const { rows } = UpsertWorkPlanRowsSchema.parse(req.body);
    const result = await workPlanRepository.upsertRows(req.params.id, rows);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function updateRowActual(req: Request, res: Response, next: NextFunction) {
  try {
    const data = UpdateRowActualSchema.parse(req.body);
    const row = await workPlanRepository.updateRowActual(req.params.rowId, data);
    if (!row) throw new ApiError(404, 'Row not found');
    res.json(row);
  } catch (err) {
    next(err);
  }
}

export async function signApproval(req: Request, res: Response, next: NextFunction) {
  try {
    const data = SignApprovalSchema.parse(req.body);
    const approval = await workPlanRepository.sign(req.params.id, data);
    res.json(approval);
  } catch (err) {
    next(err);
  }
}

export async function deleteWorkPlan(req: Request, res: Response, next: NextFunction) {
  try {
    const plan = await workPlanRepository.findById(req.params.id);
    if (!plan) throw new ApiError(404, 'Work plan not found');
    await workPlanRepository.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
