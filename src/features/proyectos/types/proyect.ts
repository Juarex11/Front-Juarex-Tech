export interface Proyectos {
  id: number;
  name: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  client_id: number;
  created_at?: string;
  updated_at?: string;
}