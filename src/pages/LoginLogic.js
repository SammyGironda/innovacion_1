import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';
import LoginPage from '../components/LoginPage';

export default function LoginLogic() {
  const { login, error } = useAuth();
  const { showToast } = useToast();

  const handleLogin = async (email, password) => {
    const user = await login(email, password);
    if (user) showToast('¡Bienvenido!', 'success');
    else showToast(error || 'Error de autenticación', 'error');
  };

  return (
    <LoginPage
      onLogin={handleLogin}
      error={error}
    />
  );
}
