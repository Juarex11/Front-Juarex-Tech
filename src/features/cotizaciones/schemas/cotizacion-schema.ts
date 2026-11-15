import { z } from 'zod';

export const cotizacionSchema = z.object({
  title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
  description: z.string().optional(),
  total_amount: z.number().min(0, 'El monto total no puede ser negativo'),
  status: z.enum(['draft', 'sent', 'in_review', 'approved', 'rejected']),
  client_id: z.number().min(1, 'Debe seleccionar un ID de cliente válido'),
  project_id: z.number().nullable().optional(),
  valid_until: z.string().optional(),
});

export type CotizacionFormData = z.infer<typeof cotizacionSchema>;