import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api, { TOKEN_KEY } from './api/client.js';

const USER_KEY = 'src_user';
const DEFAULT_KASIR = {
  id: 2,
  name: 'Kasir Alfiamart 1',
  username: 'alfiamartsatu',
  role: 'kasir',
  branch: 'alfiamart1',
};
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const clearSession = () => { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY); };

export function AuthProvider({ children }) {
  // Langsung masuk sebagai Kasir Alfiamart 1 tanpa login
  const [user, setUser] = useState(DEFAULT_KASIR);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(USER_KEY, JSON.stringify(DEFAULT_KASIR));
  }, []);

  useEffect(() => {
    const onExpired = () => { setUser(DEFAULT_KASIR); };
    window.addEventListener('auth:expired', onExpired);
    return () => window.removeEventListener('auth:expired', onExpired);
  }, []);

  const login = useCallback(async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    localStorage.setItem(TOKEN_KEY, res.data.data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(res.data.data.user));
    setUser(res.data.data.user);
    return res.data.data.user;
  }, []);

  const logout = useCallback(() => { clearSession(); setUser(DEFAULT_KASIR); }, []);

  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}
