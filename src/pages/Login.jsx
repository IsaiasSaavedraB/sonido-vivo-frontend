import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import usePagina from '../hooks/usePagina';
import { iniciarSesion as loginBackend } from '../services/authService';
import css from '../styles/login.css?inline';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  usePagina(css, 'Login · Sonido Vivo');
  const { iniciarSesion } = useStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevos = { email: '', password: '' };
    let valid = true;

    if (!email.trim() || !emailRegex.test(email.trim())) {
      nuevos.email = 'Correo inválido.';
      valid = false;
    }
    if (!password.trim() || password.trim().length < 8) {
      nuevos.password = 'Mínimo 8 caracteres.';
      valid = false;
    }

    if (valid) {
      try {
        // Llamada real al backend Spring Boot (/api/auth/login)
        const data = await loginBackend(email.trim(), password.trim());

        // Sincroniza también el contexto global de tu tienda por si el Header lo usa
        if (iniciarSesion) {
          iniciarSesion({
            email: data.email,
            nombre: data.email.split('@')[0],
            rol: data.rol,
          });
        }

        alert('✅ Bienvenido, ' + data.email + '!');
        if (data.rol === 'ROLE_ADMIN') {
          navigate('/admin/productos');
        } else {
          navigate('/');
        }
        return;
      } catch (err) {
        nuevos.email = 'Credenciales incorrectas.';
        nuevos.password = 'Verifica tu correo o contraseña.';
      }
    }
    setErrores(nuevos);
  };

  return (
    <main>
      <section className="formulario">
        <h2><i className="fas fa-sign-in-alt"></i> Iniciar sesión</h2>
        <form id="form-login" noValidate onSubmit={handleSubmit}>
          <div className="campo">
            <label htmlFor="email"><i className="fas fa-envelope"></i> Correo electrónico</label>
            <input
              type="email"
              id="email"
              placeholder="tucorreo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <span className="error" id="email-error">{errores.email}</span>
          </div>
          <div className="campo">
            <label htmlFor="password"><i className="fas fa-lock"></i> Contraseña</label>
            <input
              type="password"
              id="password"
              placeholder="Mínimo 8 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span className="error" id="password-error">{errores.password}</span>
          </div>
          <button type="submit" className="btn btn-primary">
            <i className="fas fa-sign-in-alt"></i> Ingresar
          </button>
          <p className="enlace-form">
            ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
          </p>
          <p className="enlace-form">
            <Link to="/"><i className="fas fa-arrow-left"></i> Volver al inicio</Link>
          </p>
        </form>
      </section>
    </main>
  );
}