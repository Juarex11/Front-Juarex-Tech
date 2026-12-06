import { useEffect, useState } from 'react';
import type { CotizacionesVersion } from '@/features/cotizacionesversion/types/cotizacionVersion';
import {
  getCotizacionesVersiones,
  createCotizacionesVersion,
} from '@/features/cotizacionesversion/services/cotizaciones-version-service';


interface Props {
  cotizacionId: number | string;
}

export function CotizacionesVersionPage({ cotizacionId }: Props) {
  const [versiones, setVersiones] = useState<CotizacionesVersion[]>([]);
  const [loading, setLoading] = useState(false);

  const loadVersiones = async () => {
    setLoading(true);
    try {
      const res = await getCotizacionesVersiones(cotizacionId);
      setVersiones(res.data ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cotizacionId) loadVersiones();
  }, [cotizacionId]);

  const handleCreateVersion = async (notes?: string) => {
    await createCotizacionesVersion(cotizacionId, { notes });
    await loadVersiones();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Versiones de Cotización #{cotizacionId}</h2>
        <button
          type="button"
          onClick={() => handleCreateVersion()}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
        >
          Nueva versión
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Cargando versiones...</p>
      ) : (
        <ul className="divide-y rounded border">
          {versiones.map((v) => (
            <li key={v.id} className="flex items-center justify-between p-3 text-sm">
              <div>
                <p className="font-medium">Versión #{v.version_number ?? v.id}</p>
                {v.notes && <p className="text-gray-500">{v.notes}</p>}
              </div>
              <span className="text-xs text-gray-400">{v.created_at ?? ''}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}