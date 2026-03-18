import { z } from 'zod';

export const CreateItemSchema = z.object({
  name: z.string().min(1).max(200),
  category: z.enum(['gate', 'door', 'custom']).default('custom'),
  base_template_code: z.string().max(20).nullable().optional(),
});

export const AddItemMaterialSchema = z.object({
  material_code: z.string().min(1).max(20),
  quantity: z.number().positive(),
  /** Optional: override the material's catalogue rate (fils) */
  override_rate_fils: z.number().int().min(0).optional(),
});

export const RemoveItemMaterialSchema = z.object({
  material_code: z.string().min(1).max(20),
});

export type CreateItemInput = z.infer<typeof CreateItemSchema>;
export type AddItemMaterialInput = z.infer<typeof AddItemMaterialSchema>;
