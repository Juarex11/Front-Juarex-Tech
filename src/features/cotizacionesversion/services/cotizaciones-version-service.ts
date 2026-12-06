import { apiClient } from '@/services/api/client';
import type { ApiSuccessResponse } from '@/services/api/types';
import type { CotizacionesVersion } from '@/features/cotizacionesversion/types/cotizacionVersion';

// 1. Listar versiones de una cotización (GET /cotizaciones/{cotizacionId}/versiones)
export async function getCotizacionesVersiones(cotizacionId: number | string) {
  const response = await apiClient.get<ApiSuccessResponse<CotizacionesVersion[]>>(
    `/cotizaciones/${cotizacionId}/versiones`
  );
  return response.data;
}

// 2. Ver una versión específica (GET /cotizaciones/{cotizacionId}/versiones/{id})
export async function getCotizacionesVersionById(cotizacionId: number | string, id: number | string) {
  const response = await apiClient.get<ApiSuccessResponse<CotizacionesVersion>>(
    `/cotizaciones/${cotizacionId}/versiones/${id}`
  );
  return response.data;
}

// 3. Crear nueva versión de cotización (POST /cotizaciones/{cotizacionId}/versiones)
export async function createCotizacionesVersion(
  cotizacionId: number | string,
  versionData: Partial<CotizacionesVersion> = {}
) {
  const response = await apiClient.post<ApiSuccessResponse<CotizacionesVersion>>(
    `/cotizaciones/${cotizacionId}/versiones`,
    versionData
  );
  return response.data;
}