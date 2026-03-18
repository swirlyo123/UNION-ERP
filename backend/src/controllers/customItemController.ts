import { Request, Response, NextFunction } from 'express';
import { customItemRepository } from '../repositories/customItemRepository';
import { CreateCustomItemSchema } from '@erp/shared';

export const customItemController = {
  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const items = await customItemRepository.findAll();
      res.json({ data: items });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = CreateCustomItemSchema.parse(req.body);
      const item = await customItemRepository.create(input);
      res.status(201).json({ data: item });
    } catch (err) {
      next(err);
    }
  },
};
