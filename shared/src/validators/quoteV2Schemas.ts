import { z } from 'zod';

const TemplateItemSchema = z.object({
  type: z.literal('template'),
  template_id: z.string().uuid(),
  width_mm: z.number().int().positive().optional(),
  height_mm: z.number().int().positive().optional(),
  quantity: z.number().int().positive(),
});

const CustomItemSchema = z.object({
  type: z.literal('custom'),
  custom_item_id: z.string().uuid().optional(),
  name: z.string().min(1).max(200),
  rate_fils: z.number().int().min(0),
  quantity: z.number().int().positive(),
});

const SavedItemSchema = z.object({
  type: z.literal('saved_item'),
  item_id: z.string().uuid(),
  quantity: z.number().int().positive().max(9999),
});

export const QuotationItemSchema = z.discriminatedUnion('type', [
  TemplateItemSchema,
  CustomItemSchema,
  SavedItemSchema,
]);

/** Legacy: create project + items in one request */
export const CreateProjectV2Schema = z.object({
  client_name: z.string().min(1).max(200),
  project_name: z.string().min(1).max(200),
  items: z.array(QuotationItemSchema).min(1).max(200),
});

/** New: create project only (no components/items) */
export const CreateProjectV3Schema = z.object({
  client_name: z.string().min(1).max(200),
  project_name: z.string().min(1).max(200),
});

/** Create a quotation (name + optional items) */
export const CreateQuotationSchema = z.object({
  name: z.string().min(1).max(200).default('Quote 1'),
  items: z.array(QuotationItemSchema).max(200).default([]),
});

/** Save/replace items in a quotation */
export const SaveQuotationSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  items: z.array(QuotationItemSchema).max(200),
});

export const CreateCustomItemSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  rate_fils: z.number().int().min(0),
  unit: z.string().min(1).max(20).default('pcs'),
});

export const CreateTemplateSchema = z.object({
  code: z.string().min(1).max(20),
  name: z.string().min(1).max(200),
  parent_code: z.string().min(1).max(20).optional(),
  design_type: z.enum(['fixed', 'sliding', 'louver', 'door']),
  panel_count: z.number().int().positive().default(1),
  default_width_mm: z.number().int().positive(),
  default_height_mm: z.number().int().positive(),
  system: z.string().max(10).optional(),
  layout_json: z.record(z.unknown()).optional(),
});

export type TemplateItemInput = z.infer<typeof TemplateItemSchema>;
export type CustomItemInput = z.infer<typeof CustomItemSchema>;
export type SavedItemInput = z.infer<typeof SavedItemSchema>;
export type QuotationItemInput = z.infer<typeof QuotationItemSchema>;
export type CreateProjectV2Input = z.infer<typeof CreateProjectV2Schema>;
export type CreateProjectV3Input = z.infer<typeof CreateProjectV3Schema>;
export type CreateQuotationInput = z.infer<typeof CreateQuotationSchema>;
export type SaveQuotationInput = z.infer<typeof SaveQuotationSchema>;
export type CreateCustomItemInput = z.infer<typeof CreateCustomItemSchema>;
export type CreateTemplateInput = z.infer<typeof CreateTemplateSchema>;
