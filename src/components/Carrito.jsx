import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import necesario para redirigir
import { useCart } from '../components/CartContext';
import '../css/carrito.css';

const IMAGE_BASE_URL = "http://localhost:8082";

export default function Carrito() {
  const { cart, setCart } = useCart();
  const navigate = useNavigate(); // Hook para movernos entre páginas

  // 1. LÓGICA DE VALIDACIÓN DE IMAGEN
  const getValidImageUrl = (imagePath) => {
    if (!imagePath) return '/img/logo1.png';
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('/')) return `${IMAGE_BASE_URL}${imagePath}`;
    return imagePath;
  };

  const limpiarPrecio = (precioString) => {
    if (typeof precioString === 'number') return precioString;
    if (!precioString || typeof precioString !== 'string') return 0;
    let limpio = precioString.replace(/[^\d.,]/g, ''); 
    if (limpio.includes(',')) {
        limpio = limpio.replace('.', '').replace(',', '.');
    }
    return parseFloat(limpio) || 0;
  };

  const calcularTotal = () =>
    cart.reduce((acc, item) => acc + limpiarPrecio(item.price) * (item.cantidad || 0), 0);
    
  const aumentar = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    ));
  };

  const disminuir = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.cantidad > 1
        ? { ...item, cantidad: item.cantidad - 1 }
        : item
    ));
  };

  const eliminar = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // 2. NUEVA LÓGICA: FINALIZAR COMPRA CON GUARDADO
  const handleFinalizarCompra = () => {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user")); // Obtenemos datos del usuario

      // A. Verificar Login
      if (!token) {
          alert("🔒 Debes iniciar sesión para realizar una compra.");
          navigate("/mi-cuenta"); // Te lleva al login
          return;
      }

      // B. Confirmar y Procesar
      const totalNum = calcularTotal();
      const totalFormateado = totalNum.toLocaleString('es-CL');
      const confirmacion = window.confirm(`Total a pagar: $${totalFormateado}\n¿Deseas confirmar tu compra?`);

      if (confirmacion) {
          // --- NUEVA LÓGICA: GUARDAR LA ORDEN ---
          
          // 1. Crear el objeto de la nueva orden
          const nuevaOrden = {
              id: Date.now(), // ID único temporal basado en la fecha
              date: new Date().toISOString(), // Fecha actual
              total: totalNum,
              buyer: {
                  nombre: (user?.firstname || "") + " " + (user?.lastname || "Usuario"),
                  email: user?.username || "email@test.com"
              },
              items: cart // Guardamos qué productos compró
          };

          // 2. Obtener órdenes antiguas del localStorage
          const ordenesGuardadas = JSON.parse(localStorage.getItem("orders")) || [];

          // 3. Agregar la nueva y guardar
          ordenesGuardadas.push(nuevaOrden);
          localStorage.setItem("orders", JSON.stringify(ordenesGuardadas));

          // --- FIN NUEVA LÓGICA ---

          alert("✅ ¡Compra realizada con éxito! La orden ha sido registrada.");
          setCart([]); // Vaciar carrito visualmente
          navigate("/"); // Volver al inicio
      }
  };

  return (
    <div className="container-carrito">
      <h4 className="mb-4 text-center">🛒 Resumen de compra</h4>

      {cart.length === 0 ? (
        <div className="text-center">
          <p>Tu carrito está vacío.</p>
        </div>
      ) : (
        <div className="list-group mb-4">
          {cart.map(item => (
            <div 
                key={item.id} 
                className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-center py-3"
            >
              {/* Imagen y Detalles */}
              <div className="d-flex align-items-center flex-grow-1">
                <img 
                    src={getValidImageUrl(item.image)} 
                    alt={item.nombre || 'Producto'} 
                    style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8, marginRight: 15 }} 
                    onError={(e) => e.target.src = '/img/logo1.png'}
                />
                
                <div className="text-start">
                  <h6 className="mb-1 fw-bold">{item.nombre || 'Producto sin nombre'}</h6>
                  <small className="text-muted">
                    Precio unitario: {item.price || '$0'} 
                  </small>
                </div>
              </div>

              {/* Controles */}
              <div className="d-flex align-items-center my-2 my-md-0 mx-md-3">
                <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => disminuir(item.id)}>-</button>
                <span className="mx-2 fw-bold">{item.cantidad || 0}</span>
                <button className="btn btn-sm btn-outline-secondary ms-2" onClick={() => aumentar(item.id)}>+</button>
              </div>

              {/* Subtotal y Eliminar */}
              <div className="d-flex align-items-center">
                <div className="text-end me-3">
                    <small className="text-muted">Subtotal:</small>
                    <div className="fw-bold">
                        ${ ( limpiarPrecio(item.price) * (item.cantidad || 0) ).toLocaleString('es-CL') }
                    </div>
                </div>

                <button 
                    className="btn btn-sm btn-danger" 
                    onClick={() => eliminar(item.id)} 
                    title="Eliminar producto"
                >
                    🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TOTAL FINAL */}
      <div className="cart-total text-end mb-4 fw-bold fs-5">
        Total: ${calcularTotal().toLocaleString('es-CL')}
      </div>

      {cart.length > 0 && (
        <div className="d-grid gap-2 col-12 col-md-6 mx-auto">
          {/* 3. BOTÓN CON EL EVENTO ONCLICK */}
          <button 
            className="btn btn-pink btn-lg" 
            id="checkout-btn"
            onClick={handleFinalizarCompra}
          >
            Finalizar compra
          </button>
        </div>
      )}
    </div>
  );
}