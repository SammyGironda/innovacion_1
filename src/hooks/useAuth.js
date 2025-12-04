// Hook de autenticación para AgroApp
import { useState, useEffect } from 'react';
import { login, register, getSession, logout, updateSession } from '../services/AuthService';

export function useAuth() {
  const [user, setUser] = useState(getSession());
  const [error, setError] = useState(null);

  useEffect(() => {
    setUser(getSession());
  }, []);

  const handleLogin = async (email, password) => {
    try {
      const u = login(email, password);
      setUser(u);
      setError(null);
      return u;
    } catch (e) {
      setError(e.message);
      return null;
    }
  };

  const handleRegister = async (data) => {
    try {
      const u = register(data);
      setUser(u);
      setError(null);
      return u;
    } catch (e) {
      setError(e.message);
      return null;
    }
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  const handleUpdate = (updates) => {
    updateSession(updates);
    setUser(getSession());
  };

  return {
    user,
    error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    update: handleUpdate,
    isAuthenticated: !!user
  };
}
