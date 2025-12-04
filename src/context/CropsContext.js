// Contexto global para cultivos
import { createContext, useContext } from 'react';
import { useCrops } from '../hooks/useCrops';

const CropsContext = createContext(null);

export function CropsProvider({ children }) {
  const crops = useCrops();
  return <CropsContext.Provider value={crops}>{children}</CropsContext.Provider>;
}

export function useCropsContext() {
  return useContext(CropsContext);
}
