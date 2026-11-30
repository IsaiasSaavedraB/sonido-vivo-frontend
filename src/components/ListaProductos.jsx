import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { obtenerProductos, eliminarProducto } from '../services/productoService';

function ListaProductos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const respuesta = await obtenerProductos();
      setProductos(respuesta.data);
    } catch (error) {
      console.error('Error al cargar los productos:', error);
    }
  };

  const manejarEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        await eliminarProducto(id);
        cargarDatos();
      } catch (error) {
        console.error('Error al eliminar:', error);
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Catálogo de Productos - Sonido Vivo</h2>
      <Link to="/admin/productos/nuevo">
        <button style={{ marginBottom: '15px', padding: '8px 14px' }}>
          + Agregar Producto
        </button>
      </Link>

      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Marca</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center' }}>No hay productos registrados</td>
            </tr>
          ) : (
            productos.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.nombre}</td>
                <td>{item.marca}</td>
                <td>{item.categoria}</td>
                <td>${item.precio}</td>
                <td>{item.stock}</td>
                <td>
                  <Link to={`/admin/productos/editar/${item.id}`}>
                    <button style={{ marginRight: '8px' }}>Editar</button>
                  </Link>
                  <button onClick={() => manejarEliminar(item.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListaProductos;