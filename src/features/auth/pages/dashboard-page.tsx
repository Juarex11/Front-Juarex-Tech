import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';

import { useAuthStore } from '../stores/auth-store';

export function DashboardPage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <main className="space-y-4 p-8">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <p>Área privada de la aplicación.</p>
      {user && (
        <p>
          Sesión iniciada como {user.name} ({user.role.name})
        </p>
      )}
      <Button onClick={handleLogout}>Cerrar sesión</Button>
    </main>
  );
}