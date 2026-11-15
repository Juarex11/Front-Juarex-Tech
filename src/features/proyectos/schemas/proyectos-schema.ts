import { z } from 'zod';

export const projectSchema = z.object({
  name: z.string().min(3, 'El nombre del proyecto debe tener al menos 3 caracteres'),
  description: z.string().optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']),
  client_id: z.number().min(1, 'Debe seleccionar un cliente válido'),
});

export type ProjectFormData = z.infer<typeof projectSchema>;