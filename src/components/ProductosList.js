// src/components/ProductosList.js

import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient'; // Importa el cliente de Supabase

function ProductosList() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProductos = async () => {
      try {
        console.log("Iniciando la carga de productos desde Supabase...");
        
        // 1. Obtener los productos desde la tabla 'productos'
        const { data, error } = await supabase
          .from('productos')
          .select('*');
        
        if (error) throw error;

        // 2. Verificar si la respuesta es vacía
        if (data.length === 0) {
          console.log("¡No hay productos en la base de datos!");
          setProductos([]);
        } else {
          setProductos(data);
          console.log("Productos obtenidos con éxito:", data);
        }

        setLoading(false); // Finaliza el estado de carga
      } catch (err) {
        console.error("Error al obtener los productos:", err.message);
        setError("Error al cargar los productos. Por favor, inténtalo de nuevo más tarde.");
        setLoading(false);
      }
    };

    getProductos(); // Llamar a la función para obtener los productos
  }, []);

  if (loading) {
    return <p>Cargando productos...</p>;
  }

  if (error) {
    return <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>;
  }

  if (productos.length === 0) {
    return <p>Actualmente no hay productos disponibles en la tienda.</p>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Nuestros Deliciosos Productos</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        {productos.map(producto => (
          <div
            key={producto.idproducto}
            style={{
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              padding: '15px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            {producto.imagen_url ? (
              <img
                src={producto.imagen_url}
                alt={producto.nombreproducto || 'Producto sin nombre'}
                style={{
                  width: '100%',
                  height: '180px',
                  objectFit: 'cover',
                  borderRadius: '4px',
                  marginBottom: '10px'
                }}
              />
            ) : (
              <p style={{ color: 'gray', fontStyle: 'italic' }}>Imagen no disponible</p>
            )}
            <h3 style={{ margin: '0 0 5px 0', fontSize: '1.2em' }}>
              {producto.nombreproducto || 'Nombre no disponible'}
            </h3>
            <p style={{ fontSize: '0.9em', color: '#555', marginBottom: '10px' }}>
              {producto.descripcion || 'Descripción no disponible'}
            </p>
            <p style={{ fontWeight: 'bold', fontSize: '1.1em', color: '#333' }}>
              Categoría: {producto.categoria || 'N/A'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductosList;