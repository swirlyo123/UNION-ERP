import { Request, Response, NextFunction } from 'express';
import { bomRepository } from '../repositories/bomRepository';
import {
  CreateBomTemplateSchema,
  UpdateBomTemplateSchema,
  BomTemplateFiltersSchema,
  BomCalculationInputSchema,
  BomByComponentInputSchema,
} from '@erp/shared';
import { z } from 'zod';

export const bomController = {
  // -------------------------------------------------------------------------
  // BOM Templates
  // -------------------------------------------------------------------------

  async listTemplates(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filters = BomTemplateFiltersSchema.parse(req.query);
      const templates = await bomRepository.findAll(filters);
      res.json({ data: templates });
    } catch (err) {
      next(err);
    }
  },

  async getTemplate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const template = await bomRepository.findById(req.params.id);
      if (!template) {
        res.status(404).json({ message: 'BOM template entry not found' });
        return;
      }
      res.json({ data: template });
    } catch (err) {
      next(err);
    }
  },

  async createTemplate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = CreateBomTemplateSchema.parse(req.body);
      const template = await bomRepository.create(input);
      res.status(201).json({ data: template });
    } catch (err) {
      next(err);
    }
  },

  async updateTemplate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = UpdateBomTemplateSchema.parse(req.body);
      const template = await bomRepository.update(req.params.id, input);
      if (!template) {
        res.status(404).json({ message: 'BOM template entry not found' });
        return;
      }
      res.json({ data: template });
    } catch (err) {
      next(err);
    }
  },

  async deleteTemplate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const ok = await bomRepository.delete(req.params.id);
      if (!ok) {
        res.status(404).json({ message: 'BOM template entry not found' });
        return;
      }
      res.json({ message: 'BOM template entry deleted' });
    } catch (err) {
      next(err);
    }
  },

  async listVillaTypes(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const types = await bomRepository.listVillaTypes();
      res.json({ data: types });
    } catch (err) {
      next(err);
    }
  },

  // -------------------------------------------------------------------------
  // Calculation
  // -------------------------------------------------------------------------

  async calculate(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = BomCalculationInputSchema.parse(req.body);
      const result = await bomRepository.calculate(input);
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },

  /**
   * Component BOM lookup.
   * Body: { component_code: "W01", quantity: 10 }
   */
  async calculateByComponent(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = BomByComponentInputSchema.parse(req.body);
      const result = await bomRepository.getBomByComponent(input);
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },

  /**
   * Calculate for multiple villa types in one request.
   * Body: { inputs: [{ villa_type, quantity }, ...] }
   */
  async calculateMultiple(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const schema = z.object({
        inputs: z.array(BomCalculationInputSchema).min(1).max(20),
      });
      const { inputs } = schema.parse(req.body);
      const result = await bomRepository.calculateMultiple(inputs);
      res.json({ data: result });
    } catch (err) {
      next(err);
    }
  },
};
