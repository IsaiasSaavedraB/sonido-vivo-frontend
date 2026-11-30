import { Navigate, Outlet } from 'react-router-dom';
import { obtenerUsuarioActual, obtenerToken } from '../services/authService';

export default function RutaProtegida({ rolRequerido }) {
  const token = obtenerToken();
  const usuario = obtenerUsuarioActual();

  // Si no hay sesión activa, redirige al Login
  if (!token || !usuario) {
    return <Navigate to="/login" replace />;
  }

  // Si la ruta exige un rol específico (ej. ROLE_ADMIN) y no coincide, bloquea el acceso
  if (rolRequerido && usuario.rol !== rolRequerido) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}