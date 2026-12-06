import { useEffect, useState } from 'react';
import type { Subtask } from '@/features/subtask/types/subtask';
import {
  getSubtasks,
  createSubtask,
  deleteSubtask,
} from '@/features/subtask/services/subtask-service';


interface Props {
  tareaId: number | string;
}

export function SubtaskPage({ tareaId }: Props) {
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [loading, setLoading] = useState(false);

  const loadSubtasks = async () => {
    setLoading(true);
    try {
      const res = await getSubtasks(tareaId);
      setSubtasks(res.data ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tareaId) loadSubtasks();
  }, [tareaId]);

  const handleCreate = async (payload: Omit<Subtask, 'id' | 'task_id'>) => {
    await createSubtask(tareaId, payload);
    await loadSubtasks();
  };

  const handleDelete = async (id: number | string) => {
    await deleteSubtask(tareaId, id);
    await loadSubtasks();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Subtareas de Tarea #{tareaId}</h2>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Cargando subtareas...</p>
      ) : (
        <ul className="divide-y rounded border">
          {subtasks.map((sub) => (
            <li key={sub.id} className="flex items-center justify-between p-3 text-sm">
              <div>
                <p className="font-medium">{sub.title}</p>
                {sub.description && <p className="text-gray-500">{sub.description}</p>}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(sub.id)}
                className="text-red-600 hover:underline"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}