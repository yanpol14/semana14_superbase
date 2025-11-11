import React from 'react';
import ReactDOM from 'react-dom/client'; // Importa 'react-dom/client' en lugar de 'react-dom'
import App from './App';
import './index.css'; // Si tienes estilos globales, asegúrate de que este archivo exista

// Selecciona el elemento raíz en tu HTML
const rootElement = document.getElementById('root');

// Crea la raíz usando la nueva API de React 18
const root = ReactDOM.createRoot(rootElement);

// Renderiza tu aplicación
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);