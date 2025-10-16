import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Carrito from './pages/Carrito';
import Productos from './pages/Productos';
import Contacto from './pages/Contacto';
import Conocenos from './pages/Conocenos';
import Despacho from './pages/Despacho';
import MiCuenta from './pages/MiCuenta';
import Registrarse from './pages/Registrarse';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/conocenos" element={<Conocenos />} />
        <Route path="/despacho" element={<Despacho />} />
        <Route path="/mi-cuenta" element={<MiCuenta />} />
        <Route path="/registrarse" element={<Registrarse />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;