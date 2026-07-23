import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
});

// Guardião de Ida: anexa o token a todas as requisições
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Guardião de Volta: escuta as maldições 401 (token inválido/expirado)
api.interceptors.response.use(
  (response) => response, // Se a resposta for boa, só devolve
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token'); // Remove a chave falsa
      window.location.href = '/login';  // Redireciona para o portão de entrada
    }
    return Promise.reject(error);
  }
);

export default api;