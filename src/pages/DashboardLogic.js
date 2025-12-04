import { useCrops } from '../hooks/useCrops';
import DashboardPage from '../components/DashboardPage';

export default function DashboardLogic() {
  const { cultivos } = useCrops();
  // Ejemplo: calcular estadísticas reales
  const stats = {
    activos: cultivos.length,
    produccion: cultivos.reduce((acc, c) => acc + (c.production || 0), 0),
    agua: cultivos.reduce((acc, c) => acc + (c.waterLevel || 0), 0),
    alertas: cultivos.filter(c => c.status === 'warning' || c.status === 'critical').length
  };

  return <DashboardPage stats={stats} cultivos={cultivos} />;
}
