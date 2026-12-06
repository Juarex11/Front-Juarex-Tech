import { z } from 'zod';

export const subtaskSchema = z.object({
  title: z.string().trim().min(1, 'El título es obligatorio'),
  description: z.string().trim().optional(),
  completed: z.boolean().optional(),
  status: z.string().trim().optional(),
});

export type SubtaskSchema = z.infer<typeof subtaskSchema>;