import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  crearProducto,
  obtenerProductoPorId,
  actualizarProducto
} from '../services/productoService';

function FormularioProducto() {
  const [nombre, setNombre] = useState('');
  const [marca, setMarca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      obtenerProductoPorId(id)
        .then((res) => {
          const data = res.data;
          setNombre(data.nombre);
          setMarca(data.marca);
          setCategoria(data.categoria);
          setPrecio(data.precio);
          setStock(data.stock);
        })
        .catch((err) => console.error('Error al obtener producto:', err));
    }
  }, [id]);

  const guardarOActualizar = async (e) => {
    e.preventDefault();
    const producto = {
      nombre,
      marca,
      categoria,
      precio: parseFloat(precio),
      stock: parseInt(stock, 10)
    };

    try {
      if (id) {
        await actualizarProducto(id, producto);
      } else {
        await crearProducto(producto);
      }
      navigate('/admin/productos');
    } catch (error) {
      console.error('Error al guardar:', error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '450px' }}>
      <h2>{id ? 'Editar Producto' : 'Nuevo Producto'}</h2>
      <form onSubmit={guardarOActualizar}>
        <div style={{ marginBottom: '10px' }}>
          <label>Nombre:</label><br />
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required style={{ width: '100%' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Marca:</label><br />
          <input type="text" value={marca} onChange={(e) => setMarca(e.target.value)} style={{ width: '100%' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Categoría:</label><br />
          <input type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} style={{ width: '100%' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Precio:</label><br />
          <input type="number" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)} required style={{ width: '100%' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Stock:</label><br />
          <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required style={{ width: '100%' }} />
        </div>

        <button type="submit" style={{ marginRight: '10px' }}>
          {id ? 'Actualizar' : 'Guardar'}
        </button>
        <Link to="/admin/productos">
          <button type="button">Cancelar</button>
        </Link>
      </form>
    </div>
  );
}

export default FormularioProducto;