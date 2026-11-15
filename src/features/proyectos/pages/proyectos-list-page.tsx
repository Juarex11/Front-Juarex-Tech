import { useEffect, useState } from 'react';
import type { Proyectos } from '@/features/proyectos/types/proyect';
import {
  getProyectos,
  createProyectos,
  updateProyectos,
  deleteProyectos,
  restoreProyectos,
} from '@/features/proyectos/services/proyectos-service';
import { ProyectosTable } from '@/features/proyectos/components/proyectos-table';
import { ProyectosFormModal } from '@/features/proyectos/components/proyectos-form-modal';

export function ProyectosListPage() {
  const [proyectos, setProyectos] = useState<Proyectos[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  // Estados para el Modal (puedes adaptarlo cuando crees tu project-form-modal)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Proyectos | null>(null);

  const fetchProjects = async (searchTerm = '') => {
    setLoading(true);
    try {
      const response = await getProyectos(searchTerm);
      setProyectos(response.data || response || []);
    } catch (error) {
      console.warn('API no disponible o error cargando proyectos. Usando datos de prueba:', error);
      
      // DATOS DE PRUEBA TEMPORALES (para que la vista no se quede en blanco)
      setProyectos([
        { id: 1, name: 'Sistema Web E-commerce', description: 'Plataforma de ventas online', status: 'in_progress', client_id: 1 },
        { id: 2, name: 'App Móvil de Delivery', description: 'Aplicación para pedidos de comida', status: 'pending', client_id: 2 },
        { id: 3, name: 'Rediseño de ERP', description: 'Actualización de módulos internos', status: 'completed', client_id: 3 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects(search);
  }, [search]);

  const handleOpenCreate = () => {
    setSelectedProject(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project: Proyectos) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleSubmitForm = async (formData: Omit<Proyectos, 'id'>) => {
    if (selectedProject?.id) {
      await updateProyectos(selectedProject.id, formData);
    } else {
      await createProyectos(formData);
    }
    fetchProjects(search);
    setIsModalOpen(false);
  };

  const handleDelete = async (id: number | string) => {
    if (confirm('¿Estás seguro de eliminar este proyecto?')) {
      try {
        await deleteProyectos(id);
        fetchProjects(search);
      } catch (error) {
        console.error('Error al eliminar proyecto:', error);
      }
    }
  };

  const handleRestore = async (id: number | string) => {
    try {
      await restoreProyectos(id);
      fetchProjects(search);
    } catch (error) {
      console.error('Error al restaurar proyecto:', error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestión de Proyectos</h1>
          <p className="text-sm text-gray-500">
            Administra los proyectos y su estado en el sistema.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          + Nuevo Proyecto
        </button>
      </div>
      

      <div className="max-w-md">
        <input
          type="text"
          placeholder="Buscar por nombre de proyecto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading ? (
        <div className="text-center py-8 text-gray-500">Cargando proyectos...</div>
      ) : (
        <ProyectosTable
          projects={proyectos}
          onView={(project) =>
            alert(
              `Detalles del proyecto:\nID: ${project.id}\nNombre: ${project.name}\nCliente ID: ${project.client_id}\nEstado: ${project.status}\nDescripción: ${project.description || 'Sin descripción'}`
            )
          }
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
          onRestore={handleRestore}
        />
      )}

      {/* Modal Reutilizable de Proyectos */}
      <ProyectosFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={selectedProject}
        title={selectedProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}
      />
    </div>
  );
}