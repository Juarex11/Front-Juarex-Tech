import type { Cotizacion } from '../types/cotizacion';

interface CotizacionTableProps {
  cotizaciones: Cotizacion[];
  onView: (cotizacion: Cotizacion) => void;
  onEdit: (cotizacion: Cotizacion) => void;
  onDelete: (id: number | string) => void;
  onAction: (id: number | string, action: 'send' | 'review' | 'approve' | 'reject') => void;
}

const statusLabels: Record<Cotizacion['status'], { label: string; className: string }> = {
  draft: { label: 'Borrador', className: 'bg-gray-100 text-gray-800' },
  sent: { label: 'Enviada', className: 'bg-blue-100 text-blue-800' },
  in_review: { label: 'En Revisión', className: 'bg-yellow-100 text-yellow-800' },
  approved: { label: 'Aprobada', className: 'bg-green-100 text-green-800' },
  rejected: { label: 'Rechazada', className: 'bg-red-100 text-red-800' },
};

export function CotizacionTable({
  cotizaciones,
  onView,
  onEdit,
  onDelete,
  onAction,
}: CotizacionTableProps) {
  if (cotizaciones.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No se encontraron cotizaciones registradas.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-50 text-xs uppercase text-gray-700">
          <tr>
            <th className="px-6 py-3">ID</th>
            <th className="px-6 py-3">Título</th>
            <th className="px-6 py-3">Cliente ID</th>
            <th className="px-6 py-3">Monto Total</th>
            <th className="px-6 py-3">Estado</th>
            <th className="px-6 py-3 text-center">Flujo</th>
            <th className="px-6 py-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {cotizaciones.map((item) => {
            const statusInfo = statusLabels[item.status] || {
              label: item.status,
              className: 'bg-gray-100 text-gray-800',
            };

            return (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{item.id}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                <td className="px-6 py-4">#{item.client_id}</td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  S/ {Number(item.total_amount).toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${statusInfo.className}`}
                  >
                    {statusInfo.label}
                  </span>
                </td>
                <td className="px-6 py-4 text-center space-x-1">
                  {item.id && (
                    <>
                      <button
                        onClick={() => onAction(item.id!, 'send')}
                        className="px-2 py-0.5 text-xs bg-blue-50 text-blue-600 rounded hover:bg-blue-100"
                        title="Enviar cotización"
                      >
                        Enviar
                      </button>
                      <button
                        onClick={() => onAction(item.id!, 'review')}
                        className="px-2 py-0.5 text-xs bg-yellow-50 text-yellow-700 rounded hover:bg-yellow-100"
                        title="Marcar en revisión"
                      >
                        Revisar
                      </button>
                      <button
                        onClick={() => onAction(item.id!, 'approve')}
                        className="px-2 py-0.5 text-xs bg-green-50 text-green-700 rounded hover:bg-green-100"
                        title="Aprobar cotización"
                      >
                        Aprobar
                      </button>
                      <button
                        onClick={() => onAction(item.id!, 'reject')}
                        className="px-2 py-0.5 text-xs bg-red-50 text-red-600 rounded hover:bg-red-100"
                        title="Rechazar cotización"
                      >
                        Rechazar
                      </button>
                    </>
                  )}
                </td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button
                    onClick={() => onView(item)}
                    className="px-2 py-1 text-xs font-medium text-blue-600 hover:underline"
                  >
                    Ver
                  </button>
                  <button
                    onClick={() => onEdit(item)}
                    className="px-2 py-1 text-xs font-medium text-amber-600 hover:underline"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => item.id && onDelete(item.id)}
                    className="px-2 py-1 text-xs font-medium text-red-600 hover:underline"
                  >
                    Eliminar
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