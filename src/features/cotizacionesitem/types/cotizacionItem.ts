export interface CotizacionesItem {
  id: number;
  cotizacion_id: number;
  name: string;
  description?: string;
  quantity: number;
  unit_price: number;
  subtotal?: number;
  created_at?: string;
  updated_at?: string;
}