// Antes:
// import './App.css'; // Elimina o comenta esta línea

// Después (comentado o eliminado):
// import './App.css'; 
import React from 'react';
import ProductosList from './components/ProductosList';

function App() {
  return (
    <div className="App">
      <header className="App-header" style={{ textAlign: 'center', padding: '20px', background: '#f8f8f8', borderBottom: '1px solid #eee' }}>
        <h1>Bienvenido a Delicia Bakery Online</h1>
        <p>Los mejores sabores caseros a un clic.</p>
      </header>
      <main>
        <ProductosList /> 
      </main>
      <footer style={{ textAlign: 'center', padding: '20px', background: '#f8f8f8', borderTop: '1px solid #eee', marginTop: '30px' }}>
        <p>&copy; {new Date().getFullYear()} Delicia Bakery. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
