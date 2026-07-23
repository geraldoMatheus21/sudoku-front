import { createContext, useContext, useState, type ReactNode, useEffect } from 'react';
import api from '../services/api';

interface User {
  id: number;
  username: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const isAuthenticated = !!token;

  // Sempre que o token mudar, configura o header Authorization
  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [token]);

  // Se houver token, busca os dados do usuário
  useEffect(() => {
    if (token) {
      api.get('/auth/me') // endpoint que retorna o usuário autenticado
        .then(response => setUser(response.data))
        .catch(() => {
          // Se falhar (token inválido/expirado), limpa tudo
          setToken(null);
          localStorage.removeItem('token');
        });
    }
  }, [token]);

  const login = async (username: string, password: string) => {
    const response = await api.post('/auth/login', { username, password });
    const { token: newToken } = response.data; // extrai apenas o token
    setToken(newToken);
    localStorage.setItem('token', newToken);
    // O useEffect acima buscará o usuário automaticamente
  };

  const register = async (username: string, password: string) => {
    await api.post('/auth/register', { username, password });
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);