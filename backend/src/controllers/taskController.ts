import { Request, Response, NextFunction } from 'express';
import {
  CreateTaskSchema,
  UpdateTaskSchema,
  UpdateTaskStatusSchema,
  TaskFiltersSchema,
  CreateCommentSchema,
  CreateReminderSchema,
} from '@erp/shared';
import { taskRepository } from '../repositories/taskRepository';
import { ApiError } from '../middleware/errorHandler';

export const taskController = {
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const body = CreateTaskSchema.parse(req.body);
      const task = await taskRepository.create({
        ...body,
        assigned_by: req.user!.userId,
      });
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  },

  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filters = TaskFiltersSchema.parse(req.query);
      const { rows, total } = await taskRepository.findAll(filters, req.user!.userId, false);
      res.json({
        data: rows,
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
  },

  async myTasks(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filters = TaskFiltersSchema.parse(req.query);
      const { rows, total } = await taskRepository.findAll(filters, req.user!.userId, true);
      res.json({
        data: rows,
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
  },

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const task = await taskRepository.findById(req.params.id);
      if (!task) throw new ApiError(404, 'Task not found');
      res.json(task);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const body = UpdateTaskSchema.parse(req.body);
      const task = await taskRepository.update(req.params.id, {
        ...body,
        assigned_by: req.user!.userId,
      });
      if (!task) throw new ApiError(404, 'Task not found');
      res.json(task);
    } catch (err) {
      next(err);
    }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { status } = UpdateTaskStatusSchema.parse(req.body);
      const task = await taskRepository.updateStatus(req.params.id, status);
      if (!task) throw new ApiError(404, 'Task not found');
      res.json(task);
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const deleted = await taskRepository.delete(req.params.id);
      if (!deleted) throw new ApiError(404, 'Task not found');
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },

  async addComment(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { content } = CreateCommentSchema.parse(req.body);
      const comment = await taskRepository.addComment(req.params.id, req.user!.userId, content);
      res.status(201).json(comment);
    } catch (err) {
      next(err);
    }
  },

  async getComments(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const comments = await taskRepository.getComments(req.params.id);
      res.json(comments);
    } catch (err) {
      next(err);
    }
  },

  async addReminder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { remind_at, channel } = CreateReminderSchema.parse(req.body);
      const reminder = await taskRepository.addReminder(req.params.id, remind_at, channel);
      res.status(201).json(reminder);
    } catch (err) {
      next(err);
    }
  },

  async deleteReminder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const deleted = await taskRepository.deleteReminder(req.params.rid);
      if (!deleted) throw new ApiError(404, 'Reminder not found or already sent');
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
