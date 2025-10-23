import React, { useState } from 'react';
import '../css/carrito.css';

export default function Carrito() {
  const [cart, setCart] = useState([
    { id: 1, nombre: "Galletas de mantequilla", precio: 2500, cantidad: 2 },
    { id: 2, nombre: "Brownie artesanal", precio: 1800, cantidad: 1 },
  ]);

  const calcularTotal = () => {
    return cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  };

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

  return (
    <div className="container mt-5">
      <h4 className="mb-4">🛒 Resumen de compra</h4>

      {cart.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <div className="list-group mb-4">
          {cart.map(item => (
            <div key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-0">{item.nombre}</h6>
                <small>${item.precio.toLocaleString()}</small>
              </div>

              <div className="d-flex align-items-center">
                <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => disminuir(item.id)}>-</button>
                <span>{item.cantidad}</span>
                <button className="btn btn-sm btn-outline-secondary ms-2" onClick={() => aumentar(item.id)}>+</button>
                <button className="btn btn-sm btn-danger ms-3" onClick={() => eliminar(item.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="cart-total mb-3 fw-bold">
        Total: ${calcularTotal().toLocaleString()}
      </div>

      <button className="btn btn-pink" id="checkout-btn">Finalizar compra</button>
    </div>
  );
}

