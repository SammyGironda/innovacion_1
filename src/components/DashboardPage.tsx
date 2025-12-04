import { Card } from "./ui/card";
import { TrendingUp, TrendingDown, Droplets, Thermometer, Sprout, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const productionData = [
  { month: "Ene", value: 45 },
  { month: "Feb", value: 52 },
  { month: "Mar", value: 48 },
  { month: "Abr", value: 61 },
  { month: "May", value: 58 },
  { month: "Jun", value: 67 },
];

const weatherData = [
  { day: "Lun", temp: 22 },
  { day: "Mar", temp: 24 },
  { day: "Mié", temp: 23 },
  { day: "Jue", temp: 25 },
  { day: "Vie", temp: 26 },
  { day: "Sáb", temp: 24 },
  { day: "Dom", temp: 23 },
];

export function DashboardPage() {
  const stats = [
    {
      title: "Cultivos Activos",
      value: "12",
      change: "+2 este mes",
      icon: Sprout,
      trend: "up",
      color: "text-accent",
    },
    {
      title: "Producción Estimada",
      value: "67 ton",
      change: "+12% vs mes anterior",
      icon: TrendingUp,
      trend: "up",
      color: "text-primary",
    },
    {
      title: "Consumo de Agua",
      value: "2,340 L",
      change: "-8% vs mes anterior",
      icon: Droplets,
      trend: "down",
      color: "text-secondary",
    },
    {
      title: "Alertas Activas",
      value: "3",
      change: "Requieren atención",
      icon: AlertTriangle,
      trend: "neutral",
      color: "text-destructive",
    },
  ];

  const recentActivities = [
    { id: 1, action: "Riego completado", crop: "Tomate - Parcela A", time: "Hace 2 horas" },
    { id: 2, action: "Fertilización aplicada", crop: "Maíz - Parcela B", time: "Hace 5 horas" },
    { id: 3, action: "Análisis de pH realizado", crop: "Lechuga - Parcela C", time: "Hace 1 día" },
    { id: 4, action: "Nueva siembra registrada", crop: "Zanahoria - Parcela D", time: "Hace 2 días" },
  ];

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Welcome Section */}
      <div>
        <h2>Bienvenido de nuevo</h2>
        <p className="text-muted-foreground">
          Aquí está un resumen de tus cultivos y actividades recientes
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl">{stat.value}</p>
                  <div className="flex items-center gap-1 text-sm">
                    {stat.trend === "up" && (
                      <TrendingUp className="size-4 text-accent" />
                    )}
                    {stat.trend === "down" && (
                      <TrendingDown className="size-4 text-accent" />
                    )}
                    <span className="text-muted-foreground">{stat.change}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
                  <Icon className="size-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Production Chart */}
        <Card className="p-6">
          <div className="space-y-4">
            <div>
              <h3>Producción Mensual</h3>
              <p className="text-sm text-muted-foreground">
                Toneladas producidas por mes
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#53708C" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Weather Chart */}
        <Card className="p-6">
          <div className="space-y-4">
            <div>
              <h3>Pronóstico de Temperatura</h3>
              <p className="text-sm text-muted-foreground">
                Próximos 7 días (°C)
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weatherData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#3E852D"
                  strokeWidth={2}
                  dot={{ fill: "#3E852D", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3>Actividad Reciente</h3>
            <button className="text-sm text-primary hover:underline">
              Ver todo
            </button>
          </div>
          
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="w-2 h-2 mt-2 bg-accent rounded-full flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p>{activity.action}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {activity.crop}
                  </p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
