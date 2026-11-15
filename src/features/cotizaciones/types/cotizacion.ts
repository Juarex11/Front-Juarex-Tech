export type CotizacionStatus = 'draft' | 'sent' | 'in_review' | 'approved' | 'rejected';

export interface Cotizacion {
  id?: number | string;
  title: string;
  description?: string;
  total_amount: number;
  status: CotizacionStatus;
  client_id: number;
  project_id?: number | null;
  valid_until?: string;
  created_at?: string;
  updated_at?: string;
}