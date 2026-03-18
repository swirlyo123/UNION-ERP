import { Request, Response, NextFunction } from 'express';
import { materialRepository } from '../repositories/materialRepository';
import {
  CreateMaterialSchema,
  UpdateMaterialSchema,
  MaterialFiltersSchema,
  StockAdjustmentSchema,
} from '@erp/shared';

export const materialController = {
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filters = MaterialFiltersSchema.parse(req.query);
      const { rows, total } = await materialRepository.findAll(filters);
      res.json({
        data: rows,
        meta: { total, page: filters.page, limit: filters.limit },
      });
    } catch (err) {
      next(err);
    }
  },

  async getOne(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const material = await materialRepository.findById(req.params.id);
      if (!material) {
        res.status(404).json({ message: 'Material not found' });
        return;
      }
      res.json({ data: material });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = CreateMaterialSchema.parse(req.body);

      // Prevent duplicate codes
      const existing = await materialRepository.findByCode(input.code);
      if (existing) {
        res.status(409).json({ message: `Material code "${input.code}" already exists` });
        return;
      }

      const material = await materialRepository.create(input);
      res.status(201).json({ data: material });
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = UpdateMaterialSchema.parse(req.body);

      // If updating code, check uniqueness
      if (input.code) {
        const existing = await materialRepository.findByCode(input.code);
        if (existing && existing.id !== req.params.id) {
          res.status(409).json({ message: `Material code "${input.code}" already exists` });
          return;
        }
      }

      const material = await materialRepository.update(req.params.id, input);
      if (!material) {
        res.status(404).json({ message: 'Material not found' });
        return;
      }
      res.json({ data: material });
    } catch (err) {
      next(err);
    }
  },

  async deactivate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ok = await materialRepository.deactivate(req.params.id);
      if (!ok) {
        res.status(404).json({ message: 'Material not found' });
        return;
      }
      res.json({ message: 'Material deactivated' });
    } catch (err) {
      next(err);
    }
  },

  async adjustStock(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = StockAdjustmentSchema.parse(req.body);
      const userId = req.user!.userId;

      const result = await materialRepository.adjustStock(
        req.params.id,
        input,
        userId,
      );
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },

  async getMovements(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const limit = parseInt(String(req.query.limit ?? 50), 10);
      const offset = parseInt(String(req.query.offset ?? 0), 10);

      const material = await materialRepository.findById(req.params.id);
      if (!material) {
        res.status(404).json({ message: 'Material not found' });
        return;
      }

      const movements = await materialRepository.getMovements(req.params.id, limit, offset);
      res.json({ data: movements });
    } catch (err) {
      next(err);
    }
  },
};
