import { createContext, useContext, useMemo, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => JSON.parse(localStorage.getItem('dietSession') || 'null'));

  const saveSession = (data) => {
    localStorage.setItem('dietSession', JSON.stringify(data));
    setSession(data);
  };

  const login = async (form) => {
    const { data } = await api.post('/auth/login', form);
    saveSession(data);
  };

  const register = async (form) => {
    const { data } = await api.post('/auth/register', form);
    saveSession(data);
  };

  const logout = () => {
    localStorage.removeItem('dietSession');
    setSession(null);
  };

  const value = useMemo(() => ({
    session,
    user: session,
    isAdmin: session?.role === 'ADMIN',
    login,
    register,
    logout
  }), [session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

