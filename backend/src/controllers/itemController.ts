import { Request, Response, NextFunction } from 'express';
import { itemRepository } from '../repositories/itemRepository';
import { materialRepository } from '../repositories/materialRepository';
import { CreateItemSchema, AddItemMaterialSchema } from '@erp/shared';
import { ApiError } from '../middleware/errorHandler';

export const itemController = {
  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const items = await itemRepository.findAll();
      res.json({ data: items });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const item = await itemRepository.findById(req.params.id);
      if (!item) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }
      res.json({ data: item });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = CreateItemSchema.parse(req.body);
      const item = await itemRepository.create(input);
      res.status(201).json({ data: item });
    } catch (err) {
      next(err);
    }
  },

  async addMaterial(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const item = await itemRepository.findById(id);
      if (!item) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }

      const input = AddItemMaterialSchema.parse(req.body);

      // Look up current rate from materials table (used unless override provided)
      const material = await materialRepository.findByCode(input.material_code);
      if (!material) {
        throw new ApiError(400, `Material "${input.material_code}" not found`);
      }

      const unitRate = input.override_rate_fils ?? material.rate_fils;
      await itemRepository.addMaterial(id, input, unitRate);
      const totalCost = await itemRepository.recalculate(id);
      const updated = await itemRepository.findById(id);

      res.json({ data: { ...updated, total_cost_fils: totalCost } });
    } catch (err) {
      next(err);
    }
  },

  async removeMaterial(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id, materialCode } = req.params;
      const removed = await itemRepository.removeMaterial(id, materialCode);
      if (!removed) {
        res.status(404).json({ error: 'Material not found on item' });
        return;
      }
      await itemRepository.recalculate(id);
      const updated = await itemRepository.findById(id);
      res.json({ data: updated });
    } catch (err) {
      next(err);
    }
  },

  async calculate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const item = await itemRepository.findById(id);
      if (!item) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }
      const totalCost = await itemRepository.recalculate(id);
      res.json({ data: { total_cost_fils: totalCost, total_cost_bhd: totalCost / 1000 } });
    } catch (err) {
      next(err);
    }
  },

  async deleteItem(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const deleted = await itemRepository.delete(req.params.id);
      if (!deleted) {
        res.status(404).json({ error: 'Item not found' });
        return;
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
