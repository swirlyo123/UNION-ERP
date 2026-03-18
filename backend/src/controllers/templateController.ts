import { Request, Response, NextFunction } from 'express';
import { templateRepository } from '../repositories/templateRepository';
import { CreateTemplateSchema } from '@erp/shared';

export const templateController = {
  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const templates = await templateRepository.findAll();
      res.json({ data: templates });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const template = await templateRepository.findById(req.params.id);
      if (!template) {
        res.status(404).json({ message: 'Template not found' });
        return;
      }
      res.json({ data: template });
    } catch (err) {
      next(err);
    }
  },

  /** Create a custom (non-base) template, optionally derived from a base template */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const input = CreateTemplateSchema.parse(req.body);
      const template = await templateRepository.create(input);
      res.status(201).json({ data: template });
    } catch (err) {
      next(err);
    }
  },
};
