// Hook para lógica de ajustes/perfil
import { useState } from 'react';
import { getSession, updateSession } from '../services/AuthService';
import { updateUser } from '../services/DataService';

export function useSettings() {
  const [profile, setProfile] = useState(getSession());
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const updateProfile = (updates) => {
    try {
      updateSession(updates);
      updateUser(profile.id, updates);
      setProfile({ ...profile, ...updates });
      setError(null);
      setSuccess('Perfil actualizado correctamente');
      return true;
    } catch (e) {
      setError(e.message);
      setSuccess(null);
      return false;
    }
  };

  const changePassword = (newPassword) => {
    try {
      updateSession({ password: newPassword });
      updateUser(profile.id, { password: newPassword });
      setProfile({ ...profile, password: newPassword });
      setError(null);
      setSuccess('Contraseña actualizada');
      return true;
    } catch (e) {
      setError(e.message);
      setSuccess(null);
      return false;
    }
  };

  return {
    profile,
    error,
    success,
    updateProfile,
    changePassword
  };
}
