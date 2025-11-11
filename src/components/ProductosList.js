// src/components/ProductosList.js

import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore'; 
// Importa la instancia de Firestore desde tu archivo de configuración
// Asegúrate de que la ruta sea correcta según donde hayas puesto firebaseConfig.js
import { db } from '../firebaseConfig'; 

function ProductosList() {
  // Estado para almacenar la lista de productos
  const [productos, setProductos] = useState([]);
  // Estado para indicar si los datos están cargando
  const [loading, setLoading] = useState(true);
  // Estado para manejar cualquier error que pueda ocurrir
  const [error, setError] = useState(null);

  // useEffect se ejecuta después del renderizado inicial y cada vez que sus dependencias cambian.
  // El array vacío `[]` al final significa que solo se ejecutará una vez, al montar el componente.
  useEffect(() => {
    const getProductos = async () => {
      try {
        // console.log para ver en la consola del navegador que se está iniciando la carga
        console.log("Iniciando la carga de productos desde Firestore...");
        
        // 1. Obtener una referencia a la colección 'Productos' en Firestore
        // 'db' es la instancia de Firestore que importamos.
        // 'Productos' es el nombre de tu colección.
        const productosCollectionRef = collection(db, 'Productos'); 
        
        // 2. Obtener todos los documentos de esa colección
        // `getDocs` devuelve un `QuerySnapshot` que contiene los documentos.
        const snapshot = await getDocs(productosCollectionRef);
        
        // Comprobar si la colección está vacía
        if (snapshot.empty) {
          console.log("¡La colección 'Productos' está vacía! No hay productos para mostrar.");
          setProductos([]); // Asegurarse de que el array de productos esté vacío
        } else {
          // 3. Mapear los documentos del snapshot a un array de objetos JavaScript.
          // Por cada documento (doc), extraemos sus datos (`doc.data()`)
          // y su ID (`doc.id`), que es útil para las `keys` en React.
          const fetchedProducts = snapshot.docs.map(doc => ({ 
            id: doc.id, 
            ...doc.data() 
          }));
          setProductos(fetchedProducts); // Actualizar el estado con los productos obtenidos
          console.log("Productos obtenidos con éxito:", fetchedProducts);
        }
        
        setLoading(false); // Indicar que la carga ha terminado
      } catch (err) {
        // Capturar y registrar cualquier error que ocurra durante la operación
        console.error("Error al obtener los productos:", err.message);
        setError("Error al cargar los productos. Por favor, inténtalo de nuevo más tarde.");
        setLoading(false); // Indicar que la carga ha terminado, incluso si fue con error
      }
    };

    getProductos(); // Llamar a la función para obtener los productos
  }, []); // Dependencias vacías: solo se ejecuta una vez al montar

  // Lógica de renderizado condicional basada en el estado
  if (loading) {
    return <p>Cargando productos...</p>; // Muestra esto mientras los datos están cargando
  }

  if (error) {
    return <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>; // Muestra el mensaje de error si algo falló
  }

  if (productos.length === 0) {
    return <p>Actualmente no hay productos disponibles en la tienda.</p>; // Si no hay productos
  }

  // Si hay productos, los renderizamos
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
            key={producto.id}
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
            {producto.imagenUrl ? (
              <img
                src={producto.imagenUrl}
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
