import { apiClient } from '@/services/api/client';
import type { ApiSuccessResponse } from '@/services/api/types';
import type { Subtask } from '@/features/subtask/types/subtask';

// 1. Listar subtareas de una tarea (GET /tareas/{tareaId}/subtareas)
export async function getSubtasks(tareaId: number | string, search = '') {
  const response = await apiClient.get<ApiSuccessResponse<Subtask[]>>(
    `/tareas/${tareaId}/subtareas`,
    {
      params: { search },
    }
  );
  return response.data;
}


// 2. Ver una subtarea (GET /tareas/{tareaId}/subtareas/{id})
export async function getSubtaskById(tareaId: number | string, id: number | string) {
  const response = await apiClient.get<ApiSuccessResponse<Subtask>>(
    `/tareas/${tareaId}/subtareas/${id}`
  );
  return response.data;
}

// 3. Crear subtarea (POST /tareas/{tareaId}/subtareas)
export async function createSubtask(
  tareaId: number | string,
  subtaskData: Omit<Subtask, 'id' | 'task_id'>
) {
  const response = await apiClient.post<ApiSuccessResponse<Subtask>>(
    `/tareas/${tareaId}/subtareas`,
    subtaskData
  );
  return response.data;
}

// 4. Actualizar subtarea (PATCH /tareas/{tareaId}/subtareas/{id})
export async function updateSubtask(
  tareaId: number | string,
  id: number | string,
  subtaskData: Partial<Subtask>
) {
  const response = await apiClient.patch<ApiSuccessResponse<Subtask>>(
    `/tareas/${tareaId}/subtareas/${id}`,
    subtaskData
  );
  return response.data;
}

// 5. Eliminar subtarea (DELETE /tareas/{tareaId}/subtareas/{id})
export async function deleteSubtask(tareaId: number | string, id: number | string) {
  const response = await apiClient.delete<ApiSuccessResponse<null>>(
    `/tareas/${tareaId}/subtareas/${id}`
  );
  return response.data;
}

// 6. Listar asignados de una subtarea (GET /tareas/{tareaId}/subtareas/{id}/assignees)
export async function getSubtaskAssignees(tareaId: number | string, id: number | string) {
  const response = await apiClient.get<ApiSuccessResponse<unknown>>(
    `/tareas/${tareaId}/subtareas/${id}/assignees`
  );
  return response.data;
}

// 7. Sincronizar asignados (PUT /tareas/{tareaId}/subtareas/{id}/assignees)
export async function syncSubtaskAssignees(
  tareaId: number | string,
  id: number | string,
  userIds: number[]
) {
  const response = await apiClient.put<ApiSuccessResponse<unknown>>(
    `/tareas/${tareaId}/subtareas/${id}/assignees`,
    { user_ids: userIds }
  );
  return response.data;
}

// 8. Agregar asignado (POST /tareas/{tareaId}/subtareas/{id}/assignees)
export async function addSubtaskAssignee(
  tareaId: number | string,
  id: number | string,
  userId: number
) {
  const response = await apiClient.post<ApiSuccessResponse<unknown>>(
    `/tareas/${tareaId}/subtareas/${id}/assignees`,
    { user_id: userId }
  );
  return response.data;
}

// 9. Eliminar asignado (DELETE /tareas/{tareaId}/subtareas/{id}/assignees/{assigneeId})
export async function removeSubtaskAssignee(
  tareaId: number | string,
  id: number | string,
  assigneeId: number | string
) {
  const response = await apiClient.delete<ApiSuccessResponse<null>>(
    `/tareas/${tareaId}/subtareas/${id}/assignees/${assigneeId}`
  );
  return response.data;
}