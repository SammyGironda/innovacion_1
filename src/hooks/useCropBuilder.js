// Hook para manejo de parcelas en Crop Builder
import { useState, useEffect } from 'react';
import { getParcels, addParcel, updateParcel, deleteParcel } from '../services/DataService';

export function useCropBuilder(cultivoId) {
  const [parcels, setParcels] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (cultivoId) setParcels(getParcels(cultivoId));
  }, [cultivoId]);

  const createParcel = (parcel) => {
    try {
      addParcel(cultivoId, parcel);
      setParcels(getParcels(cultivoId));
      setError(null);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  const editParcel = (parcelId, updates) => {
    try {
      updateParcel(cultivoId, parcelId, updates);
      setParcels(getParcels(cultivoId));
      setError(null);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  const removeParcel = (parcelId) => {
    try {
      deleteParcel(cultivoId, parcelId);
      setParcels(getParcels(cultivoId));
      setError(null);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  return {
    parcels,
    error,
    createParcel,
    editParcel,
    removeParcel
  };
}
