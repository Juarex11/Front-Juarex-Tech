import { z } from 'zod';

export const cotizacionItemSchema = z.object({
  name: z.string().trim().min(1, 'El nombre es obligatorio'),
  description: z.string().trim().optional(),
  quantity: z.coerce.number().min(1, 'La cantidad mínima es 1'),
  unit_price: z.coerce.number().min(0, 'El precio unitario no puede ser negativo'),
});

export type CotizacionItemSchema = z.infer<typeof cotizacionItemSchema>;