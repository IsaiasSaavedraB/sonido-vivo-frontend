import { NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { obtenerUsuarioActual, cerrarSesion as logoutBackend } from '../services/authService';

const claseNav = ({ isActive }) => (isActive ? 'activo' : undefined);

export default function Header({ simple = false }) {
  const { usuarioActual, cerrarSesion, cantidadCarrito, abrirCarrito } = useStore();
  const navigate = useNavigate();

  // Prioriza el usuario persistido en localStorage para que sobreviva a F5
  const usuario = obtenerUsuarioActual() || usuarioActual;
  const estaLogueado = Boolean(usuario);
  const esAdmin = !simple && (usuario?.rol === 'ROLE_ADMIN' || usuario?.rol === 'admin');

  const manejarCerrarSesion = (e) => {
    e.preventDefault();
    logoutBackend(); // Borra el token y usuario de localStorage
    if (cerrarSesion) cerrarSesion(); // Limpia el StoreContext
    navigate('/login');
  };

  return (
    <header>
      <div className="logo">
        <i className="fas fa-music"></i>
        <h1>Sonido Vivo</h1>
        <span>Instrumentos &amp; Equipos</span>
      </div>
      <nav>
        <ul>
          <li>
            <NavLink to="/" end className={claseNav}>
              <i className="fas fa-home"></i> Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/productos" className={claseNav}>
              <i className="fas fa-store"></i> Catálogo
            </NavLink>
          </li>

          {!estaLogueado ? (
            <>
              <li>
                <NavLink to="/login" className={claseNav}>
                  <i className="fas fa-sign-in-alt"></i> Login
                </NavLink>
              </li>
              <li>
                <NavLink to="/registro" className={claseNav}>
                  <i className="fas fa-user-plus"></i> Registro
                </NavLink>
              </li>
            </>
          ) : (
            <>
              {esAdmin && (
                <li>
                  <NavLink to="/admin/productos" className={claseNav}>
                    <i className="fas fa-cog"></i> Admin
                  </NavLink>
                </li>
              )}
              <li>
                <a href="#logout" onClick={manejarCerrarSesion}>
                  <i className="fas fa-sign-out-alt"></i> Cerrar sesión ({usuario.email.split('@')[0]})
                </a>
              </li>
            </>
          )}
        </ul>
      </nav>
      {!simple && (
        <div className="cart-icon" id="cart-icon" onClick={abrirCarrito}>
          <i className="fas fa-shopping-bag"></i>
          <span id="cart-count">{cantidadCarrito}</span>
        </div>
      )}
    </header>
  );
}