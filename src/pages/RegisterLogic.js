import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';
import RegisterPage from '../components/RegisterPage';

export default function RegisterLogic() {
  const { register, error } = useAuth();
  const { showToast } = useToast();

  const handleRegister = async (data) => {
    const user = await register(data);
    if (user) showToast('¡Cuenta creada exitosamente!', 'success');
    else showToast(error || 'Error al registrar', 'error');
  };

  return (
    <RegisterPage
      onRegister={handleRegister}
      error={error}
    />
  );
}
