// App principal envuelta en todos los providers
import { AuthProvider } from './context/AuthContext';
import { CropsProvider } from './context/CropsContext';
import { SidebarProvider } from './context/SidebarContext';
import { ToastProvider } from './context/ToastContext';
import { ModalProvider } from './context/ModalContext';
import AppRouter from './router/AppRouter';

export default function App() {
  return (
    <AuthProvider>
      <CropsProvider>
        <SidebarProvider>
          <ToastProvider>
            <ModalProvider>
              <AppRouter />
            </ModalProvider>
          </ToastProvider>
        </SidebarProvider>
      </CropsProvider>
    </AuthProvider>
  );
}
