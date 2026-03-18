import { z } from 'zod';
import { MaterialCategory, MaterialUnit } from '../types';

// ---------------------------------------------------------------------------
// Material
// ---------------------------------------------------------------------------

export const CreateMaterialSchema = z.object({
  code: z.string().min(1).max(50),
  name: z.string().min(1).max(200),
  category: z.nativeEnum(MaterialCategory),
  unit: z.nativeEnum(MaterialUnit),
  /** Rate in fils (BHD × 1000) */
  rate_fils: z.number().int().min(0),
  stock_qty: z.number().min(0).default(0),
  bar_length_m: z.number().positive().nullable().optional(),
  weight_gm: z.number().positive().nullable().optional(),
  notes: z.string().max(1000).nullable().optional(),
});

export const UpdateMaterialSchema = CreateMaterialSchema.partial();

export const MaterialFiltersSchema = z.object({
  category: z.nativeEnum(MaterialCategory).optional(),
  search: z.string().optional(),
  is_active: z
    .string()
    .transform((v) => v === 'true')
    .pipe(z.boolean())
    .optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(200).default(50),
});

// ---------------------------------------------------------------------------
// Stock adjustment
// ---------------------------------------------------------------------------

export const StockAdjustmentSchema = z.object({
  /** Positive = stock in, Negative = stock out/waste */
  qty_change: z.number().refine((v) => v !== 0, 'qty_change cannot be zero'),
  movement_type: z.enum(['in', 'out', 'adjustment', 'waste']),
  reason: z.string().min(1).max(500),
  reference_id: z.string().uuid().nullable().optional(),
});

// ---------------------------------------------------------------------------
// BOM Template
// ---------------------------------------------------------------------------

export const CreateBomTemplateSchema = z.object({
  villa_type: z.string().min(1).max(20),
  material_id: z.string().uuid(),
  qty_per_villa: z.number().positive(),
});

export const UpdateBomTemplateSchema = z.object({
  qty_per_villa: z.number().positive(),
});

export const BomTemplateFiltersSchema = z.object({
  villa_type: z.string().optional(),
  category: z.nativeEnum(MaterialCategory).optional(),
});

// ---------------------------------------------------------------------------
// BOM Calculation
// ---------------------------------------------------------------------------

export const BomCalculationInputSchema = z.object({
  villa_type: z.string().min(1).max(20),
  quantity: z.number().int().positive(),
});

export const BomByComponentInputSchema = z.object({
  component_code: z.string().min(1).max(20),
  quantity: z.number().int().positive(),
});

// ---------------------------------------------------------------------------
// Inferred types
// ---------------------------------------------------------------------------

export type CreateMaterialInput = z.infer<typeof CreateMaterialSchema>;
export type UpdateMaterialInput = z.infer<typeof UpdateMaterialSchema>;
export type MaterialFilters = z.infer<typeof MaterialFiltersSchema>;
export type StockAdjustmentInput = z.infer<typeof StockAdjustmentSchema>;
export type CreateBomTemplateInput = z.infer<typeof CreateBomTemplateSchema>;
export type UpdateBomTemplateInput = z.infer<typeof UpdateBomTemplateSchema>;
export type BomTemplateFilters = z.infer<typeof BomTemplateFiltersSchema>;
export type BomCalculationInput = z.infer<typeof BomCalculationInputSchema>;
export type BomByComponentInput = z.infer<typeof BomByComponentInputSchema>;
