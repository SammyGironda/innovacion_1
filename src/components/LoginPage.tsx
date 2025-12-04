import { useState } from "react";
import { FormInput } from "./FormInput";
import { Button } from "./ui/button";
import { Sprout } from "lucide-react";

interface LoginPageProps {
  onLogin: () => void;
  onNavigateToRegister: () => void;
}

export function LoginPage({ onLogin, onNavigateToRegister }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { email?: string; password?: string } = {};
    
    if (!email) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email inválido";
    }
    
    if (!password) {
      newErrors.password = "La contraseña es requerida";
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    onLogin();
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Branding */}
      <div className="lg:w-1/2 bg-primary p-8 lg:p-16 flex flex-col justify-center items-center text-primary-foreground">
        <div className="max-w-md w-full space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center">
              <Sprout className="size-10 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-primary-foreground">AgroApp</h1>
              <p className="text-primary-foreground/80">Gestión Agrícola Inteligente</p>
            </div>
          </div>
          
          <div className="space-y-4 pt-8">
            <p className="text-primary-foreground/90">
              Administra tus cultivos de manera eficiente con tecnología de punta.
            </p>
            <ul className="space-y-3 text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                Monitoreo en tiempo real
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                Optimización de recursos
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                Asistente inteligente
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="lg:w-1/2 p-8 lg:p-16 flex items-center justify-center bg-background">
        <div className="max-w-md w-full space-y-8">
          <div className="space-y-2">
            <h2>Iniciar Sesión</h2>
            <p className="text-muted-foreground">
              Ingresa tus credenciales para acceder a tu cuenta
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FormInput
              id="email"
              type="email"
              label="Email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />

            <FormInput
              id="password"
              type="password"
              label="Contraseña"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Recordarme</span>
              </label>
              <button
                type="button"
                className="text-sm text-primary hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            <Button type="submit" className="w-full">
              Ingresar
            </Button>
          </form>

          <div className="text-center">
            <p className="text-muted-foreground">
              ¿No tienes cuenta?{" "}
              <button
                onClick={onNavigateToRegister}
                className="text-primary hover:underline"
              >
                Crear cuenta
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
