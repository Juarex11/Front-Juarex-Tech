import type { Proyectos } from '../types/proyect';

interface ProyectosTableProps {
  projects: Proyectos[];
  onView: (project: Proyectos) => void;
  onEdit: (project: Proyectos) => void;
  onDelete: (id: number | string) => void;
  onRestore: (id: number | string) => void;
}

const statusLabels: Record<Proyectos['status'], { label: string; className: string }> = {
  pending: { label: 'Pendiente', className: 'bg-yellow-100 text-yellow-800' },
  in_progress: { label: 'En Progreso', className: 'bg-blue-100 text-blue-800' },
  completed: { label: 'Completado', className: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelado', className: 'bg-red-100 text-red-800' },
};

export function ProyectosTable({
  projects,
  onView,
  onEdit,
  onDelete,
  onRestore,
}: ProyectosTableProps) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No se encontraron proyectos registrados.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-50 text-xs uppercase text-gray-700">
          <tr>
            <th className="px-6 py-3">ID</th>
            <th className="px-6 py-3">Nombre</th>
            <th className="px-6 py-3">Descripción</th>
            <th className="px-6 py-3">Cliente ID</th>
            <th className="px-6 py-3">Estado</th>
            <th className="px-6 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {projects.map((project) => {
            const statusInfo = statusLabels[project.status] || {
              label: project.status,
              className: 'bg-gray-100 text-gray-800',
            };

            return (
              <tr key={project.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{project.id}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{project.name}</td>
                <td className="px-6 py-4 text-gray-500 max-w-xs truncate">
                  {project.description || '-'}
                </td>
                <td className="px-6 py-4">#{project.client_id}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${statusInfo.className}`}
                  >
                    {statusInfo.label}
                  </span>
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button
                    onClick={() => onView(project)}
                    className="px-2 py-1 text-xs font-medium text-blue-600 hover:underline"
                  >
                    Ver
                  </button>
                  <button
                    onClick={() => onEdit(project)}
                    className="px-2 py-1 text-xs font-medium text-amber-600 hover:underline"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => project.id && onDelete(project.id)}
                    className="px-2 py-1 text-xs font-medium text-red-600 hover:underline"
                  >
                    Eliminar
                  </button>
                  <button
                    onClick={() => project.id && onRestore(project.id)}
                    className="px-2 py-1 text-xs font-medium text-emerald-600 hover:underline"
                  >
                    Restaurar
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}