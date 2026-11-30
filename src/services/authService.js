import axios from 'axios';

const AUTH_URL = 'http://localhost:8080/api/auth';

export const iniciarSesion = async (email, password) => {
  const res = await axios.post(`${AUTH_URL}/login`, { email, password });
  if (res.data.token) {
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('usuario', JSON.stringify({
      email: res.data.email,
      rol: res.data.rol
    }));
  }
  return res.data;
};

export const registrarUsuario = async (email, password, rol = 'ROLE_CLIENTE') => {
  return axios.post(`${AUTH_URL}/register`, { email, password, rol });
};

export const cerrarSesion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
};

export const obtenerUsuarioActual = () => {
  const data = localStorage.getItem('usuario');
  return data ? JSON.parse(data) : null;
};

export const obtenerToken = () => {
  return localStorage.getItem('token');
};