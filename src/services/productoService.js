import axios from 'axios';
import { obtenerToken } from './authService';

const api = axios.create({
  baseURL: 'http://localhost:8080/api/productos'
});

// Adjunta el token JWT en cada petición si existe en localStorage
api.interceptors.request.use((config) => {
  const token = obtenerToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const obtenerProductos = () => api.get('');
export const obtenerProductoPorId = (id) => api.get(`/${id}`);
export const crearProducto = (producto) => api.post('', producto);
export const actualizarProducto = (id, producto) => api.put(`/${id}`, producto);
export const eliminarProducto = (id) => api.delete(`/${id}`);