import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Index from './pages/Index.jsx';
import Productos from './pages/Productos.jsx';
import Conocenos from './pages/Conocenos.jsx';
import Contacto from './pages/Contacto.jsx';
import MiCuenta from './pages/MiCuenta.jsx';
import Carrito from './components/Carrito.jsx';
import Despacho from './pages/Despacho.jsx';
import Registrarse from './pages/Registrarse.jsx';
import Navbar from './components/Navbar.jsx';
import AdminPanel from './pages/AdminPanel.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/conocenos" element={<Conocenos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/mi-cuenta" element={<MiCuenta />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/despacho" element={<Despacho />} />
          <Route path="/registrarse" element={<Registrarse />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
