import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { projectRepository } from '../repositories/projectRepository';
import { quotationRepository } from '../repositories/quotationRepository';
import { quoteV2Service } from '../services/quoteV2Service';
import { CreateProjectV2Schema } from '@erp/shared';

const CreateProjectSchema = z.object({
  client_name: z.string().min(1).max(200),
  project_name: z.string().min(1).max(200),
});

export const projectController = {
  /**
   * POST /api/projects
   * Creates a project. Supports legacy format (with items) and new format (project only).
   */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (req.body.items && Array.isArray(req.body.items) && req.body.items.length > 0) {
        // Legacy: project + items in one go (backward compat)
        const input = CreateProjectV2Schema.parse(req.body);
        const project = await projectRepository.createV2(input);
        await quotationRepository.createItems(project.id, input.items);
        const items = await quotationRepository.findByProject(project.id);
        const quote = await quoteV2Service.calculateQuote(project.id, project.project_name, project.client_name, items);
        res.status(201).json({ data: quote });
      } else {
        // New: project only
        const input = CreateProjectSchema.parse(req.body);
        const project = await projectRepository.createV2(input);
        res.status(201).json({ data: project });
      }
    } catch (err) {
      next(err);
    }
  },

  /** GET /api/projects */
  async list(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const projects = await projectRepository.findAllWithQuoteCount();
      res.json({ data: projects });
    } catch (err) {
      next(err);
    }
  },

  /** GET /api/projects/:id */
  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const project = await projectRepository.findById(req.params.id);
      if (!project) {
        res.status(404).json({ message: 'Project not found' });
        return;
      }
      res.json({ data: project });
    } catch (err) {
      next(err);
    }
  },

  /** GET /api/projects/:id/quote — legacy re-calculate */
  async getQuote(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const project = await projectRepository.findById(req.params.id);
      if (!project) {
        res.status(404).json({ message: 'Project not found' });
        return;
      }
      const items = await quotationRepository.findByProject(project.id);
      const quote = await quoteV2Service.calculateQuote(project.id, project.project_name, project.client_name, items);
      res.json({ data: quote });
    } catch (err) {
      next(err);
    }
  },
};
