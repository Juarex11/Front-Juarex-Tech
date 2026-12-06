import type { CotizacionesItem } from '@/features/cotizacionesitem/types/cotizacionItem';

interface Props {
  items: CotizacionesItem[];
  onEdit?: (item: CotizacionesItem) => void;
  onDelete: (id: number) => void;
}

export function CotizacionesItemTable({ items, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-x-auto rounded border">
      <table className="min-w-full divide-y text-sm">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="px-4 py-2 font-medium">Nombre</th>
            <th className="px-4 py-2 font-medium">Descripción</th>
            <th className="px-4 py-2 font-medium">Cantidad</th>
            <th className="px-4 py-2 font-medium">P. Unitario</th>
            <th className="px-4 py-2 font-medium">Subtotal</th>
            <th className="px-4 py-2 text-right font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {items.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                No hay ítems registrados.
              </td>
            </tr>
          ) : (
            items.map((item) => {
              const subtotal = item.subtotal ?? item.quantity * item.unit_price;
              return (
                <tr key={item.id}>
                  <td className="px-4 py-2 font-medium">{item.name}</td>
                  <td className="px-4 py-2 text-gray-500">{item.description || '-'}</td>
                  <td className="px-4 py-2">{item.quantity}</td>
                  <td className="px-4 py-2">{item.unit_price.toFixed(2)}</td>
                  <td className="px-4 py-2">{subtotal.toFixed(2)}</td>
                  <td className="space-x-2 px-4 py-2 text-right">
                    {onEdit && (
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="text-blue-600 hover:underline"
                      >
                        Editar
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      className="text-red-600 hover:underline"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}