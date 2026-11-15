import { apiClient } from '@/services/api/client';
import type { ApiSuccessResponse } from '@/services/api/types';
import type { Proyectos } from '@/features/proyectos/types/proyect';

// 1. Listar proyectos (GET /projects)
export async function getProyectos(search = '') {
  const response = await apiClient.get<ApiSuccessResponse<Proyectos[]>>('/projects', {
    params: { search },
  });
  return response.data;
}

// 2. Ver un proyecto (GET /projects/{id})
export async function getProyectosById(id: number | string) {
  const response = await apiClient.get<ApiSuccessResponse<Proyectos>>(`/projects/${id}`);
  return response.data;
}

// 3. Crear proyecto (POST /projects)
export async function createProyectos(projectData: Omit<Proyectos, 'id'>) {
  const response = await apiClient.post<ApiSuccessResponse<Proyectos>>('/projects', projectData);
  return response.data;
}

// 4. Editar proyecto (PUT /projects/{id})
export async function updateProyectos(id: number | string, projectData: Partial<Proyectos>) {
  const response = await apiClient.put<ApiSuccessResponse<Proyectos>>(`/projects/${id}`, projectData);
  return response.data;
}

// 5. Eliminar proyecto (DELETE /projects/{id})
export async function deleteProyectos(id: number | string) {
  const response = await apiClient.delete<ApiSuccessResponse<null>>(`/projects/${id}`);
  return response.data;
}

// 6. Restaurar proyecto (PATCH /projects/{id}/restore)
export async function restoreProyectos(id: number | string) {
  const response = await apiClient.patch<ApiSuccessResponse<Proyectos>>(`/projects/${id}/restore`);
  return response.data;
}