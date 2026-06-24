import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/index.css'; // Importa estilos globales (opcional)
import App from './layout/App.js';  // Importa el componente principal


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);