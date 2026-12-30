import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api.js';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('campuspulse_token')));
  useEffect(() => {
    if (!localStorage.getItem('campuspulse_token')) return;
    api.get('/auth/me').then(({ data }) => setUser(data.data.user)).catch(() => { localStorage.removeItem('campuspulse_token'); }).finally(() => setLoading(false));
  }, []);
  const login = useCallback(async (endpoint, credentials) => {
    const { data } = await api.post(`/auth/${endpoint}`, credentials);
    localStorage.setItem('campuspulse_token', data.data.token);
    setUser(data.data.user);
    return data.data.user;
  }, []);
  const logout = useCallback(() => { localStorage.removeItem('campuspulse_token'); setUser(null); }, []);
  const value = useMemo(() => ({ user, loading, login, logout, setUser }), [user, loading, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
