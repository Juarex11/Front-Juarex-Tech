import { useEffect, useState } from 'react';
import type { Cotizacion } from '../types/cotizacion';
import {
  getCotizaciones,
  createCotizacion,
  updateCotizacion,
  deleteCotizacion,
  sendCotizacion,
  reviewCotizacion,
  approveCotizacion,
  rejectCotizacion,
} from '../services/cotizacion-service';
import { CotizacionTable } from '../components/cotizacion-table';
import { CotizacionFormModal } from '../components/cotizacion-form-modal';

export function CotizacionesListPage() {
  const [cotizaciones, setCotizaciones] = useState<Cotizacion[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCotizacion, setSelectedCotizacion] = useState<Cotizacion | null>(null);

  const fetchCotizaciones = async (searchTerm = '') => {
    setLoading(true);
    try {
      const response = await getCotizaciones(searchTerm);
      setCotizaciones(response.data || response || []);
    } catch (error) {
      console.warn('Error cargando cotizaciones. Usando datos de prueba:', error);
      setCotizaciones([
        { id: 1, title: 'Cotización E-commerce', description: 'Tienda virtual completa', total_amount: 4500, status: 'sent', client_id: 1 },
        { id: 2, title: 'Soporte Anual ERP', description: 'Mantenimiento preventivo', total_amount: 1800, status: 'approved', client_id: 2 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCotizaciones(search);
  }, [search]);

  const handleOpenCreate = () => {
    setSelectedCotizacion(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: Cotizacion) => {
    setSelectedCotizacion(item);
    setIsModalOpen(true);
  };

  const handleSubmitForm = async (formData: Omit<Cotizacion, 'id'>) => {
    if (selectedCotizacion?.id) {
      await updateCotizacion(selectedCotizacion.id, formData);
    } else {
      await createCotizacion(formData);
    }
    fetchCotizaciones(search);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: number | string) => {
    if (confirm('¿Estás seguro de eliminar esta cotización?')) {
      try {
        await deleteCotizacion(id);
        fetchCotizaciones(search);
      } catch (error) {
        console.error('Error al eliminar cotización:', error);
      }
    }
  };

  const handleStateAction = async (
    id: number | string,
    action: 'send' | 'review' | 'approve' | 'reject'
  ) => {
    try {
      if (action === 'send') await sendCotizacion(id);
      if (action === 'review') await reviewCotizacion(id);
      if (action === 'approve') await approveCotizacion(id);
      if (action === 'reject') await rejectCotizacion(id);
      fetchCotizaciones(search);
    } catch (error) {
      console.error(`Error al ejecutar acción ${action}:`, error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestión de Cotizaciones</h1>
          <p className="text-sm text-gray-500">
            Administra cotizaciones, envíos, revisiones y aprobaciones.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          + Nueva Cotización
        </button>
      </div>

      <div className="max-w-md">
        <input
          type="text"
          placeholder="Buscar cotización por título..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading ? (
        <div className="text-center py-8 text-gray-500">Cargando cotizaciones...</div>
      ) : (
        <CotizacionTable
          cotizaciones={cotizaciones}
          onView={(item) =>
            alert(
              `Detalle de Cotización:\nID: ${item.id}\nTítulo: ${item.title}\nCliente ID: ${item.client_id}\nMonto: S/ ${item.total_amount}\nEstado: ${item.status}\nDescripción: ${item.description || 'Sin descripción'}`
            )
          }
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
          onAction={handleStateAction}
        />
      )}

      <CotizacionFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={selectedCotizacion}
        title={selectedCotizacion ? 'Editar Cotización' : 'Nueva Cotización'}
      />
    </div>
  );
}