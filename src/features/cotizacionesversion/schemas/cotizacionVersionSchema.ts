import { z } from 'zod';

export const cotizacionVersionSchema = z.object({
  notes: z.string().trim().max(500, 'Máximo 500 caracteres').optional(),
});

export type CotizacionVersionSchema = z.infer<typeof cotizacionVersionSchema>;