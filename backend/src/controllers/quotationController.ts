import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { projectRepository } from '../repositories/projectRepository';
import { quotationRepository } from '../repositories/quotationRepository';
import { quoteV2Service } from '../services/quoteV2Service';
import { QuotationItemSchema } from '@erp/shared';

const CreateQuotationSchema = z.object({
  name: z.string().min(1).max(200).default('Quote 1'),
  items: z.array(QuotationItemSchema).min(0).max(200).default([]),
});

const SaveQuotationSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  items: z.array(QuotationItemSchema).min(0).max(200),
});

export const quotationController = {
  /** POST /api/projects/:projectId/quotes */
  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const project = await projectRepository.findById(req.params.projectId);
      if (!project) { res.status(404).json({ message: 'Project not found' }); return; }

      const input = CreateQuotationSchema.parse(req.body);
      const quotation = await quotationRepository.createQuotation(project.id, input.name);

      let quote = null;
      if (input.items.length > 0) {
        await quotationRepository.createItems(project.id, input.items, quotation.id);
        const items = await quotationRepository.findByQuotation(quotation.id);
        quote = await quoteV2Service.calculateQuote(project.id, project.project_name, project.client_name, items);
        await quotationRepository.updateQuotationTotal(quotation.id, quote.total_cost_fils);
      }

      res.status(201).json({ data: { quotation, quote } });
    } catch (err) {
      next(err);
    }
  },

  /** GET /api/projects/:projectId/quotes */
  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const project = await projectRepository.findById(req.params.projectId);
      if (!project) { res.status(404).json({ message: 'Project not found' }); return; }
      const quotations = await quotationRepository.listByProject(project.id);
      res.json({ data: quotations });
    } catch (err) {
      next(err);
    }
  },

  /** GET /api/projects/:projectId/quotes/:id */
  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const project = await projectRepository.findById(req.params.projectId);
      if (!project) { res.status(404).json({ message: 'Project not found' }); return; }

      const quotation = await quotationRepository.findQuotationById(req.params.id);
      if (!quotation || quotation.project_id !== project.id) {
        res.status(404).json({ message: 'Quotation not found' }); return;
      }

      const items = await quotationRepository.findByQuotation(quotation.id);
      let quote = null;
      if (items.length > 0) {
        quote = await quoteV2Service.calculateQuote(project.id, project.project_name, project.client_name, items);
        await quotationRepository.updateQuotationTotal(quotation.id, quote.total_cost_fils);
      }

      res.json({ data: { project, quotation, items, quote } });
    } catch (err) {
      next(err);
    }
  },

  /** PUT /api/projects/:projectId/quotes/:id — save items */
  async save(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const project = await projectRepository.findById(req.params.projectId);
      if (!project) { res.status(404).json({ message: 'Project not found' }); return; }

      const quotation = await quotationRepository.findQuotationById(req.params.id);
      if (!quotation || quotation.project_id !== project.id) {
        res.status(404).json({ message: 'Quotation not found' }); return;
      }

      const input = SaveQuotationSchema.parse(req.body);

      // Replace all items
      await quotationRepository.deleteItemsByQuotation(quotation.id);
      if (input.items.length > 0) {
        await quotationRepository.createItems(project.id, input.items, quotation.id);
      }

      const items = await quotationRepository.findByQuotation(quotation.id);
      let quote = null;
      if (items.length > 0) {
        quote = await quoteV2Service.calculateQuote(project.id, project.project_name, project.client_name, items);
        await quotationRepository.updateQuotationTotal(quotation.id, quote.total_cost_fils);
      } else {
        await quotationRepository.updateQuotationTotal(quotation.id, 0);
      }

      res.json({ data: { quotation, items, quote } });
    } catch (err) {
      next(err);
    }
  },

  /** DELETE /api/projects/:projectId/quotes/:id */
  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const quotation = await quotationRepository.findQuotationById(req.params.id);
      if (!quotation || quotation.project_id !== req.params.projectId) {
        res.status(404).json({ message: 'Quotation not found' }); return;
      }
      await quotationRepository.deleteQuotation(quotation.id);
      res.json({ data: { success: true } });
    } catch (err) {
      next(err);
    }
  },
};
