import { apiClient } from '@/services/api/client';
import type { ApiSuccessResponse } from '@/services/api/types';
import type { CotizacionesItem } from '@/features/cotizacionesitem/types/cotizacionItem';

// 1. Listar ítems de una cotización (GET /cotizaciones/{cotizacionId}/items)
export async function getCotizacionesItems(cotizacionId: number | string, search = '') {
  const response = await apiClient.get<ApiSuccessResponse<CotizacionesItem[]>>(
    `/cotizaciones/${cotizacionId}/items`,
    {
      params: { search },
    }
  );
  return response.data;
}

// 2. Ver un ítem de cotización (GET /cotizaciones/{cotizacionId}/items/{id})
export async function getCotizacionesItemById(cotizacionId: number | string, id: number | string) {
  const response = await apiClient.get<ApiSuccessResponse<CotizacionesItem>>(
    `/cotizaciones/${cotizacionId}/items/${id}`
  );
  return response.data;
}

// 3. Crear ítem de cotización (POST /cotizaciones/{cotizacionId}/items)
export async function createCotizacionesItem(
  cotizacionId: number | string,
  itemData: Omit<CotizacionesItem, 'id' | 'cotizacion_id'>
) {
  const response = await apiClient.post<ApiSuccessResponse<CotizacionesItem>>(
    `/cotizaciones/${cotizacionId}/items`,
    itemData
  );
  return response.data;
}

// 4. Editar ítem de cotización completo (PUT /cotizaciones/{cotizacionId}/items/{id})
export async function updateCotizacionesItem(
  cotizacionId: number | string,
  id: number | string,
  itemData: Partial<CotizacionesItem>
) {
  const response = await apiClient.put<ApiSuccessResponse<CotizacionesItem>>(
    `/cotizaciones/${cotizacionId}/items/${id}`,
    itemData
  );
  return response.data;
}

// 5. Actualizar parcialmente un ítem (PATCH /cotizaciones/{cotizacionId}/items/{id})
export async function patchCotizacionesItem(
  cotizacionId: number | string,
  id: number | string,
  itemData: Partial<CotizacionesItem>
) {
  const response = await apiClient.patch<ApiSuccessResponse<CotizacionesItem>>(
    `/cotizaciones/${cotizacionId}/items/${id}`,
    itemData
  );
  return response.data;
}

// 6. Eliminar ítem de cotización (DELETE /cotizaciones/{cotizacionId}/items/{id})
export async function deleteCotizacionesItem(cotizacionId: number | string, id: number | string) {
  const response = await apiClient.delete<ApiSuccessResponse<null>>(
    `/cotizaciones/${cotizacionId}/items/${id}`
  );
  return response.data;
}