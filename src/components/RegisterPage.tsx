import { useState } from "react";
import { FormInput } from "./FormInput";
import { Button } from "./ui/button";
import { Sprout } from "lucide-react";

interface RegisterPageProps {
  onRegister: () => void;
  onNavigateToLogin: () => void;
}

export function RegisterPage({ onRegister, onNavigateToLogin }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: typeof errors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    }
    
    if (!formData.email) {
      newErrors.email = "El email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }
    
    if (!formData.password) {
      newErrors.password = "La contraseña es requerida";
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirma tu contraseña";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    onRegister();
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Branding */}
      <div className="lg:w-1/2 bg-accent p-8 lg:p-16 flex flex-col justify-center items-center text-accent-foreground">
        <div className="max-w-md w-full space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
              <Sprout className="size-10 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-accent-foreground">AgroApp</h1>
              <p className="text-accent-foreground/80">Gestión Agrícola Inteligente</p>
            </div>
          </div>
          
          <div className="space-y-4 pt-8">
            <h3 className="text-accent-foreground">Únete a la revolución agrícola</h3>
            <p className="text-accent-foreground/90">
              Crea tu cuenta y comienza a gestionar tus cultivos de manera profesional.
            </p>
            <ul className="space-y-3 text-accent-foreground/80">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Gratis para comenzar
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Sin tarjeta de crédito
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Soporte técnico incluido
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="lg:w-1/2 p-8 lg:p-16 flex items-center justify-center bg-background">
        <div className="max-w-md w-full space-y-8">
          <div className="space-y-2">
            <h2>Crear Cuenta</h2>
            <p className="text-muted-foreground">
              Completa el formulario para registrarte
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <FormInput
              id="name"
              type="text"
              label="Nombre Completo"
              placeholder="Juan Pérez"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              error={errors.name}
            />

            <FormInput
              id="email"
              type="email"
              label="Email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              error={errors.email}
            />

            <FormInput
              id="password"
              type="password"
              label="Contraseña"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              error={errors.password}
            />

            <FormInput
              id="confirmPassword"
              type="password"
              label="Confirmar Contraseña"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              error={errors.confirmPassword}
            />

            <div className="flex items-start gap-2">
              <input type="checkbox" required className="mt-1" />
              <label className="text-sm text-muted-foreground">
                Acepto los{" "}
                <button type="button" className="text-primary hover:underline">
                  términos y condiciones
                </button>{" "}
                y la{" "}
                <button type="button" className="text-primary hover:underline">
                  política de privacidad
                </button>
              </label>
            </div>

            <Button type="submit" className="w-full">
              Registrarme
            </Button>
          </form>

          <div className="text-center">
            <p className="text-muted-foreground">
              ¿Ya tienes cuenta?{" "}
              <button
                onClick={onNavigateToLogin}
                className="text-primary hover:underline"
              >
                Iniciar sesión
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
