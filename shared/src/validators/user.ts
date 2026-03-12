import { z } from 'zod';
import { UserRole, LanguagePref } from '../types';

export const CreateUserSchema = z.object({
  name: z.string().min(1).max(100),
  phone: z
    .string()
    .min(8)
    .max(20)
    .regex(/^\+?[0-9]{8,20}$/, 'Invalid phone number format'),
  email: z.string().email().nullable().optional(),
  role: z.nativeEnum(UserRole),
  language_pref: z.nativeEnum(LanguagePref).default(LanguagePref.En),
});

export const UpdateUserSchema = CreateUserSchema.partial().omit({ phone: true });

export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
