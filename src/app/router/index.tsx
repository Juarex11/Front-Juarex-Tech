import { Navigate, Outlet, createBrowserRouter } from 'react-router-dom';

import { HealthPage } from '@/dev/health/health';
import { PlaygroundPage } from '@/dev/playground/playground-page';
import { GuestRoute } from '@/features/auth/components/guest-route';
import { ProtectedRoute } from '@/features/auth/components/protected-route';
import { DashboardPage } from '@/features/auth/pages/dashboard-page';
import { LoginPage } from '@/features/auth/pages/login-page';
import { ClientesListPage } from '@/features/clientes/pages/clientes-list-page';
import { ProyectosListPage } from '@/features/proyectos/pages/proyectos-list-page';
import { CotizacionesListPage } from '@/features/cotizaciones/pages/cotizaciones-list-page'; 

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/login',
    element: (
      <GuestRoute>
        <LoginPage />
      </GuestRoute>
    ),
  },
  {
    path: '/health-check',
    element: <HealthPage />,
  },
  {
    path: '/playground',
    element: <PlaygroundPage />,
  },
  {
    element: (
      <ProtectedRoute allowedRoles={['administrador', 'supervisor', 'agente', 'cliente']}>
        <Outlet />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '/dashboard',
        element: <DashboardPage />,
      },
      {
        path: '/clientes',
        element: <ClientesListPage />,
      },
      {
        path: '/proyectos',
        element: <ProyectosListPage />,
      },
      {
        path: '/cotizaciones',
        element: <CotizacionesListPage />,
      },
    ],
  },
]);