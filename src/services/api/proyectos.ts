import { apiClient } from '@/services/api/client'; 
import type { Proyectos } from '@/features/proyectos/types/proyect'; 

export const projectService = {
  async getAll(): Promise<Proyectos[]> {
    const response = await apiClient.get('/projects');
    return response.data.data;
  },

  async getById(id: number): Promise<Proyectos> {
    const response = await apiClient.get(`/projects/${id}`);
    return response.data.data;
  },

  async create(data: Omit<Proyectos, 'id'>): Promise<Proyectos> {
    const response = await apiClient.post('/projects', data);
    return response.data.data;
  },

  async update(id: number, data: Partial<Proyectos>): Promise<Proyectos> {
    const response = await apiClient.put(`/projects/${id}`, data);
    return response.data.data;
  },

  async remove(id: number): Promise<void> {
    await apiClient.delete(`/projects/${id}`);
  },
};