import { apiClient } from '@/services/api/client';
import type { Cotizacion } from '@/features/cotizaciones/types/cotizacion';

export const cotizacionService = {
  async getAll(search = ''): Promise<Cotizacion[]> {
    const response = await apiClient.get('/cotizaciones', {
      params: search ? { search } : {},
    });
    return response.data.data;
  },

  async getById(id: number | string): Promise<Cotizacion> {
    const response = await apiClient.get(`/cotizaciones/${id}`);
    return response.data.data;
  },

  async create(data: Omit<Cotizacion, 'id'>): Promise<Cotizacion> {
    const response = await apiClient.post('/cotizaciones', data);
    return response.data.data;
  },

  async update(id: number | string, data: Partial<Cotizacion>): Promise<Cotizacion> {
    const response = await apiClient.put(`/cotizaciones/${id}`, data);
    return response.data.data;
  },

  async remove(id: number | string): Promise<void> {
    await apiClient.delete(`/cotizaciones/${id}`);
  },

  async send(id: number | string): Promise<Cotizacion> {
    const response = await apiClient.patch(`/cotizaciones/${id}/send`);
    return response.data.data;
  },

  async review(id: number | string): Promise<Cotizacion> {
    const response = await apiClient.patch(`/cotizaciones/${id}/review`);
    return response.data.data;
  },

  async approve(id: number | string): Promise<Cotizacion> {
    const response = await apiClient.patch(`/cotizaciones/${id}/approve`);
    return response.data.data;
  },

  async reject(id: number | string): Promise<Cotizacion> {
    const response = await apiClient.patch(`/cotizaciones/${id}/reject`);
    return response.data.data;
  },
};