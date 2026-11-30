import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import RutaProtegida from './components/RutaProtegida';
import Inicio from './pages/Inicio';
import Productos from './pages/Productos';
import Producto from './pages/Producto';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Admin from './pages/Admin';
import AdminPedidos from './pages/AdminPedidos';
import ListaProductos from './components/ListaProductos';
import FormularioProducto from './components/FormularioProducto';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<Producto />} />
        <Route path="/producto" element={<Producto />} />
      </Route>

      <Route element={<Layout simple />}>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
      </Route>

      <Route element={<RutaProtegida rolRequerido="ROLE_ADMIN" />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/productos" element={<ListaProductos />} />
          <Route path="/admin/productos/nuevo" element={<FormularioProducto />} />
          <Route path="/admin/productos/editar/:id" element={<FormularioProducto />} />
          <Route path="/admin/pedidos" element={<AdminPedidos />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}