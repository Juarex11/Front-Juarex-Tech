import type { CotizacionesVersion } from '@/features/cotizacionesversion/types/cotizacionVersion';

interface Props {
  versiones: CotizacionesVersion[];
  onSelect?: (version: CotizacionesVersion) => void;
}

export function CotizacionesVersionTable({ versiones, onSelect }: Props) {
  return (
    <div className="overflow-x-auto rounded border">
      <table className="min-w-full divide-y text-sm">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="px-4 py-2 font-medium">Versión</th>
            <th className="px-4 py-2 font-medium">Notas</th>
            <th className="px-4 py-2 font-medium">Fecha</th>
            {onSelect && <th className="px-4 py-2 text-right font-medium">Acciones</th>}
          </tr>
        </thead>
        <tbody className="divide-y">
          {versiones.length === 0 ? (
            <tr>
              <td colSpan={onSelect ? 4 : 3} className="px-4 py-6 text-center text-gray-500">
                No hay versiones registradas.
              </td>
            </tr>
          ) : (
            versiones.map((v) => (
              <tr key={v.id}>
                <td className="px-4 py-2 font-medium">v{v.version_number ?? v.id}</td>
                <td className="px-4 py-2 text-gray-600">{v.notes || '-'}</td>
                <td className="px-4 py-2 text-gray-500">{v.created_at ?? '-'}</td>
                {onSelect && (
                  <td className="px-4 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => onSelect(v)}
                      className="text-blue-600 hover:underline"
                    >
                      Ver
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}