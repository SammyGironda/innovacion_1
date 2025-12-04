// Componente para proteger rutas privadas
import { useAuthContext } from '../context/AuthContext';

export default function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? children : null;
}
