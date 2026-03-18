import { z } from 'zod';

export const ProjectComponentInputSchema = z.object({
  component_code: z.string().min(1).max(20),
  quantity: z.number().int().positive(),
});

export const CreateProjectSchema = z.object({
  client_name: z.string().min(1).max(200),
  project_name: z.string().min(1).max(200),
  components: z.array(ProjectComponentInputSchema).min(1).max(100),
});

export type ProjectComponentInput = z.infer<typeof ProjectComponentInputSchema>;
export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;
