import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { FormInput } from "./FormInput";
import { Switch } from "./ui/switch";
import { User, Bell, Lock, Globe, LogOut, Camera } from "lucide-react";
import { ConfirmModal } from "./ConfirmModal";

export function SettingsPage({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<"profile" | "preferences" | "security">("profile");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    phone: "+52 123 456 7890",
    company: "AgroFinca SA",
    location: "Jalisco, México",
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    language: "es",
    timezone: "America/Mexico_City",
  });

  const tabs = [
    { id: "profile" as const, label: "Perfil", icon: User },
    { id: "preferences" as const, label: "Preferencias", icon: Bell },
    { id: "security" as const, label: "Seguridad", icon: Lock },
  ];

  const handleProfileUpdate = (field: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePreferenceToggle = (field: keyof typeof preferences) => {
    setPreferences((prev) => ({
      ...prev,
      [field]: typeof prev[field] === "boolean" ? !prev[field] : prev[field],
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2>Ajustes</h2>
        <p className="text-muted-foreground">
          Administra tu perfil y preferencias de la aplicación
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-t-lg transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              <Icon className="size-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-3xl">
                    JP
                  </div>
                  <button className="absolute bottom-0 right-0 p-2 bg-accent text-accent-foreground rounded-full shadow-lg hover:bg-accent/80 transition-colors">
                    <Camera className="size-4" />
                  </button>
                </div>
                <div className="flex-1">
                  <h3>{profileData.name}</h3>
                  <p className="text-muted-foreground">{profileData.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-border">
                <FormInput
                  label="Nombre Completo"
                  value={profileData.name}
                  onChange={(e) => handleProfileUpdate("name", e.target.value)}
                />
                <FormInput
                  label="Email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleProfileUpdate("email", e.target.value)}
                />
                <FormInput
                  label="Teléfono"
                  value={profileData.phone}
                  onChange={(e) => handleProfileUpdate("phone", e.target.value)}
                />
                <FormInput
                  label="Empresa"
                  value={profileData.company}
                  onChange={(e) => handleProfileUpdate("company", e.target.value)}
                />
                <FormInput
                  label="Ubicación"
                  value={profileData.location}
                  onChange={(e) => handleProfileUpdate("location", e.target.value)}
                  className="lg:col-span-2"
                />
              </div>

              <div className="flex gap-3">
                <Button>Guardar Cambios</Button>
                <Button variant="outline">Cancelar</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Preferences Tab */}
      {activeTab === "preferences" && (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3>Notificaciones</h3>
                <p className="text-sm text-muted-foreground">
                  Configura cómo quieres recibir notificaciones
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div className="flex-1">
                    <p>Notificaciones por Email</p>
                    <p className="text-sm text-muted-foreground">
                      Recibe actualizaciones importantes por correo
                    </p>
                  </div>
                  <Switch
                    checked={preferences.emailNotifications}
                    onCheckedChange={() =>
                      handlePreferenceToggle("emailNotifications")
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div className="flex-1">
                    <p>Notificaciones Push</p>
                    <p className="text-sm text-muted-foreground">
                      Alertas en tiempo real en tu dispositivo
                    </p>
                  </div>
                  <Switch
                    checked={preferences.pushNotifications}
                    onCheckedChange={() =>
                      handlePreferenceToggle("pushNotifications")
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                  <div className="flex-1">
                    <p>Reportes Semanales</p>
                    <p className="text-sm text-muted-foreground">
                      Resumen semanal de tus cultivos
                    </p>
                  </div>
                  <Switch
                    checked={preferences.weeklyReports}
                    onCheckedChange={() => handlePreferenceToggle("weeklyReports")}
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3>Configuración Regional</h3>
                <p className="text-sm text-muted-foreground">
                  Idioma y zona horaria
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-center gap-2">
                    <Globe className="size-4 text-muted-foreground" />
                    Idioma
                  </label>
                  <select
                    value={preferences.language}
                    onChange={(e) =>
                      setPreferences((prev) => ({
                        ...prev,
                        language: e.target.value,
                      }))
                    }
                    className="px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="es">Español</option>
                    <option value="en">English</option>
                    <option value="pt">Português</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label>Zona Horaria</label>
                  <select
                    value={preferences.timezone}
                    onChange={(e) =>
                      setPreferences((prev) => ({
                        ...prev,
                        timezone: e.target.value,
                      }))
                    }
                    className="px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="America/Mexico_City">
                      Ciudad de México (GMT-6)
                    </option>
                    <option value="America/New_York">Nueva York (GMT-5)</option>
                    <option value="America/Sao_Paulo">São Paulo (GMT-3)</option>
                    <option value="Europe/Madrid">Madrid (GMT+1)</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === "security" && (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3>Cambiar Contraseña</h3>
                <p className="text-sm text-muted-foreground">
                  Actualiza tu contraseña regularmente para mayor seguridad
                </p>
              </div>

              <div className="space-y-4">
                <FormInput
                  label="Contraseña Actual"
                  type="password"
                  placeholder="••••••••"
                />
                <FormInput
                  label="Nueva Contraseña"
                  type="password"
                  placeholder="••••••••"
                />
                <FormInput
                  label="Confirmar Nueva Contraseña"
                  type="password"
                  placeholder="••••••••"
                />
              </div>

              <Button>Actualizar Contraseña</Button>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <h3>Sesiones Activas</h3>
                <p className="text-sm text-muted-foreground">
                  Dispositivos donde has iniciado sesión
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-muted/30 flex items-start justify-between">
                  <div>
                    <p>Navegador Web - Windows</p>
                    <p className="text-sm text-muted-foreground">
                      Última actividad: Hoy, 14:23
                    </p>
                    <p className="text-xs text-accent">Sesión actual</p>
                  </div>
                  <Button variant="outline" size="sm" disabled>
                    Cerrar
                  </Button>
                </div>

                <div className="p-4 rounded-lg bg-muted/30 flex items-start justify-between">
                  <div>
                    <p>Mobile App - Android</p>
                    <p className="text-sm text-muted-foreground">
                      Última actividad: Ayer, 09:15
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Cerrar Sesión
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-destructive/50">
            <div className="space-y-4">
              <div>
                <h3 className="text-destructive">Zona Peligrosa</h3>
                <p className="text-sm text-muted-foreground">
                  Acciones irreversibles
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  variant="destructive"
                  onClick={() => setShowLogoutModal(true)}
                  className="w-full sm:w-auto"
                >
                  <LogOut className="size-4 mr-2" />
                  Cerrar Sesión
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      <ConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={onLogout}
        title="Cerrar Sesión"
        message="¿Estás seguro de que deseas cerrar sesión? Tendrás que volver a ingresar tus credenciales."
        confirmText="Cerrar Sesión"
        cancelText="Cancelar"
        variant="danger"
      />
    </div>
  );
}
