import { useEffect, useState } from 'react';
import type { CotizacionesItem } from '@/features/cotizacionesitem/types/cotizacionItem';
import {
  getCotizacionesItems,
  createCotizacionesItem,
  deleteCotizacionesItem,
} from '@/features/cotizacionesitem/services/cotizaciones-item-service';


interface Props {
  cotizacionId: number | string;
}

export function CotizacionesItemPage({ cotizacionId }: Props) {
  const [items, setItems] = useState<CotizacionesItem[]>([]);
  const [loading, setLoading] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await getCotizacionesItems(cotizacionId);
      setItems(res.data ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cotizacionId) loadItems();
  }, [cotizacionId]);

  const handleCreate = async (payload: Omit<CotizacionesItem, 'id' | 'cotizacion_id'>) => {
    await createCotizacionesItem(cotizacionId, payload);
    await loadItems();
  };

  const handleDelete = async (id: number | string) => {
    await deleteCotizacionesItem(cotizacionId, id);
    await loadItems();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Ítems de Cotización #{cotizacionId}</h2>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Cargando ítems...</p>
      ) : (
        <ul className="divide-y rounded border">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between p-3 text-sm">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-gray-500">
                  Cant: {item.quantity} | P. Unit: {item.unit_price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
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