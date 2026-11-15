import { apiClient } from '@/services/api/client';
import type { Cotizacion } from '../types/cotizacion';

export const getCotizaciones = async (search = '') => {
  const response = await apiClient.get('/cotizaciones', {
    params: search ? { search } : {},
  });
  return response.data;
};

export const getCotizacionById = async (id: number | string) => {
  const response = await apiClient.get(`/cotizaciones/${id}`);
  return response.data;
};

export const createCotizacion = async (data: Omit<Cotizacion, 'id'>) => {
  const response = await apiClient.post('/cotizaciones', data);
  return response.data;
};

export const updateCotizacion = async (id: number | string, data: Omit<Cotizacion, 'id'>) => {
  const response = await apiClient.put(`/cotizaciones/${id}`, data);
  return response.data;
};

export const patchCotizacion = async (id: number | string, data: Partial<Cotizacion>) => {
  const response = await apiClient.patch(`/cotizaciones/${id}`, data);
  return response.data;
};

export const deleteCotizacion = async (id: number | string) => {
  const response = await apiClient.delete(`/cotizaciones/${id}`);
  return response.data;
};

// Acciones de flujo de estado de la API (v1.cotizaciones.*)
export const sendCotizacion = async (id: number | string) => {
  const response = await apiClient.patch(`/cotizaciones/${id}/send`);
  return response.data;
};

export const reviewCotizacion = async (id: number | string) => {
  const response = await apiClient.patch(`/cotizaciones/${id}/review`);
  return response.data;
};

export const approveCotizacion = async (id: number | string) => {
  const response = await apiClient.patch(`/cotizaciones/${id}/approve`);
  return response.data;
};

export const rejectCotizacion = async (id: number | string) => {
  const response = await apiClient.patch(`/cotizaciones/${id}/reject`);
  return response.data;
};