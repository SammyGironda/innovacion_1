// Contexto global para sidebar colapsable
import { createContext, useContext, useState } from 'react';

const SidebarContext = createContext(null);
const SIDEBAR_KEY = 'agroapp_sidebar_collapsed';

export function SidebarProvider({ children }) {
  const [collapsed, setCollapsed] = useState(() => {
    const local = localStorage.getItem(SIDEBAR_KEY);
    return local ? JSON.parse(local) : false;
  });

  const toggleSidebar = () => {
    setCollapsed(prev => {
      localStorage.setItem(SIDEBAR_KEY, JSON.stringify(!prev));
      return !prev;
    });
  };

  return (
    <SidebarContext.Provider value={{ collapsed, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}
