// Router funcional con rutas privadas
import { useAuthContext } from '../context/AuthContext';

const routes = [
  { path: '/login', component: 'LoginPage', private: false },
  { path: '/register', component: 'RegisterPage', private: false },
  { path: '/dashboard', component: 'DashboardPage', private: true },
  { path: '/cultivos', component: 'CultivosPage', private: true },
  { path: '/cultivos/crear', component: 'CultivosPage', private: true },
  { path: '/cultivos/editar/:id', component: 'CultivosPage', private: true },
  { path: '/crop-builder', component: 'CropBuilderPage', private: true },
  { path: '/bot', component: 'BotPage', private: true },
  { path: '/ajustes', component: 'SettingsPage', private: true }
];

export function getRoute(path) {
  return routes.find(r => {
    if (r.path.includes(':')) {
      // Soporte para rutas con parámetros
      const base = r.path.split('/:')[0];
      return path.startsWith(base);
    }
    return r.path === path;
  });
}

export function Router({ currentPath, setCurrentPath, children }) {
  const { isAuthenticated } = useAuthContext();
  const route = getRoute(currentPath);

  if (!route) return <div>404 - Página no encontrada</div>;
  if (route.private && !isAuthenticated) {
    setCurrentPath('/login');
    return null;
  }
  // Renderiza el componente correspondiente
  return children;
}
