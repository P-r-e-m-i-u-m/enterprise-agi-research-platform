import { useAuth } from '@/hooks/useAuth';
import { LoginPage } from '@/components/LoginPage';
import { Dashboard } from '@/components/Dashboard';

export function App() {
  const { user, error, loading, login, logout } = useAuth();

  if (!user) {
    return <LoginPage onLogin={login} loading={loading} error={error} />;
  }

  return <Dashboard user={user} onLogout={logout} />;
}
