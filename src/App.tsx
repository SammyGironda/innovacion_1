import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { DashboardPage } from "./components/DashboardPage";
import { CultivosPage } from "./components/CultivosPage";
import { CropBuilderPage } from "./components/CropBuilderPage";
import { BotPage } from "./components/BotPage";
import { SettingsPage } from "./components/SettingsPage";
import { AppSidebar } from "./components/AppSidebar";
import { AppTopbar } from "./components/AppTopbar";
import { ToastContainer } from "./components/Toast";

type AuthPage = "login" | "register";
type AppPage = "dashboard" | "cultivos" | "crop-builder" | "bot" | "settings";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error";
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authPage, setAuthPage] = useState<AuthPage>("login");
  const [currentPage, setCurrentPage] = useState<AppPage>("dashboard");
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: "success" | "error") => {
    const newToast = {
      id: Date.now().toString(),
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
    addToast("¡Bienvenido a AgroApp!", "success");
  };

  const handleRegister = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
    addToast("¡Cuenta creada exitosamente!", "success");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthPage("login");
    addToast("Sesión cerrada correctamente", "success");
  };

  const handleNavigate = (page: AppPage) => {
    setCurrentPage(page);
  };

  const handleCreateCrop = () => {
    setCurrentPage("crop-builder");
  };

  const handleEditCrop = (cropId: string) => {
    console.log("Editing crop:", cropId);
    setCurrentPage("crop-builder");
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case "dashboard":
        return "Dashboard";
      case "cultivos":
        return "Mis Cultivos";
      case "crop-builder":
        return "Editor de Cultivos";
      case "bot":
        return "Asistente Virtual";
      case "settings":
        return "Ajustes";
      default:
        return "AgroApp";
    }
  };

  // Render authentication pages
  if (!isAuthenticated) {
    return (
      <>
        {authPage === "login" ? (
          <LoginPage
            onLogin={handleLogin}
            onNavigateToRegister={() => setAuthPage("register")}
          />
        ) : (
          <RegisterPage
            onRegister={handleRegister}
            onNavigateToLogin={() => setAuthPage("login")}
          />
        )}
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  // Render main application
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar currentPage={currentPage} onNavigate={handleNavigate} />
      
      <div className="lg:pl-64 transition-all duration-300">
        <AppTopbar title={getPageTitle()} />
        
        <main className="p-4 lg:p-8">
          {currentPage === "dashboard" && <DashboardPage />}
          {currentPage === "cultivos" && (
            <CultivosPage
              onCreateCrop={handleCreateCrop}
              onEditCrop={handleEditCrop}
            />
          )}
          {currentPage === "crop-builder" && <CropBuilderPage />}
          {currentPage === "bot" && <BotPage />}
          {currentPage === "settings" && <SettingsPage onLogout={handleLogout} />}
        </main>
      </div>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
