export interface Subtask {
  id: number;
  task_id: number;
  title: string;
  description?: string;
  completed?: boolean;
  status?: string;
  created_at?: string;
  updated_at?: string;
}