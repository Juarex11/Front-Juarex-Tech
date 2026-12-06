import type { Subtask } from '@/features/subtask/types/subtask';

interface Props {
  subtasks: Subtask[];
  onEdit?: (subtask: Subtask) => void;
  onDelete: (id: number) => void;
}

export function SubtaskTable({ subtasks, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-x-auto rounded border">
      <table className="min-w-full divide-y text-sm">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="px-4 py-2 font-medium">Título</th>
            <th className="px-4 py-2 font-medium">Descripción</th>
            <th className="px-4 py-2 font-medium">Estado</th>
            <th className="px-4 py-2 text-right font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {subtasks.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                No hay subtareas registradas.
              </td>
            </tr>
          ) : (
            subtasks.map((sub) => (
              <tr key={sub.id}>
                <td className="px-4 py-2 font-medium">{sub.title}</td>
                <td className="px-4 py-2 text-gray-500">{sub.description || '-'}</td>
                <td className="px-4 py-2">
                  {sub.completed ? 'Completada' : sub.status || 'Pendiente'}
                </td>
                <td className="space-x-2 px-4 py-2 text-right">
                  {onEdit && (
                    <button
                      type="button"
                      onClick={() => onEdit(sub)}
                      className="text-blue-600 hover:underline"
                    >
                      Editar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDelete(sub.id)}
                    className="text-red-600 hover:underline"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}