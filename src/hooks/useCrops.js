// Hook para manejo de cultivos (CRUD)
import { useState, useEffect } from 'react';
import { getCultivos, addCultivo, updateCultivo, deleteCultivo } from '../services/DataService';

export function useCrops() {
  const [cultivos, setCultivos] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    setCultivos(getCultivos());
  }, []);

  const createCultivo = (data) => {
    try {
      addCultivo(data);
      setCultivos(getCultivos());
      setError(null);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  const editCultivo = (id, updates) => {
    try {
      updateCultivo(id, updates);
      setCultivos(getCultivos());
      setError(null);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  const removeCultivo = (id) => {
    try {
      deleteCultivo(id);
      setCultivos(getCultivos());
      setError(null);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  return {
    cultivos,
    error,
    createCultivo,
    editCultivo,
    removeCultivo
  };
}
