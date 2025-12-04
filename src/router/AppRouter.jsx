// Router funcional con rutas privadas y lógica de navegación
import React, { useState } from 'react';
import { useAuthContext } from '../context/AuthContext';
import LoginLogic from '../pages/LoginLogic';
import RegisterLogic from '../pages/RegisterLogic';
import DashboardLogic from '../pages/DashboardLogic';
import CultivosLogic from '../pages/CultivosLogic';
import CropBuilderLogic from '../pages/CropBuilderLogic';
import BotLogic from '../pages/BotLogic';
import SettingsLogic from '../pages/SettingsLogic';

const routes = [
  { path: '/login', component: LoginLogic, private: false },
  { path: '/register', component: RegisterLogic, private: false },
  { path: '/dashboard', component: DashboardLogic, private: true },
  { path: '/cultivos', component: CultivosLogic, private: true },
  { path: '/cultivos/crear', component: CultivosLogic, private: true },
  { path: '/cultivos/editar/:id', component: CultivosLogic, private: true },
  { path: '/crop-builder', component: CropBuilderLogic, private: true },
  { path: '/bot', component: BotLogic, private: true },
  { path: '/ajustes', component: SettingsLogic, private: true }
];

function matchRoute(path) {
  for (const r of routes) {
    if (r.path.includes(':')) {
      const base = r.path.split('/:')[0];
      if (path.startsWith(base)) return r;
    } else if (r.path === path) {
      return r;
    }
  }
  return null;
}

export default function AppRouter() {
  const [currentPath, setCurrentPath] = useState('/login');
  const { isAuthenticated } = useAuthContext();
  const route = matchRoute(currentPath);

  if (!route) return <div>404 - Página no encontrada</div>;
  if (route.private && !isAuthenticated) {
    setCurrentPath('/login');
    return null;
  }
  const PageComponent = route.component;
  return <PageComponent setCurrentPath={setCurrentPath} currentPath={currentPath} />;
}
