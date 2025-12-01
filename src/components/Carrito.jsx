import React from 'react';
import { useCart } from '../components/CartContext';
import '../css/carrito.css';

// Función para limpiar el string del precio (ej: "$7.490") y obtener el valor numérico
const limpiarPrecio = (precioString) => {
    if (typeof precioString === 'number') return precioString;
    if (!precioString || typeof precioString !== 'string') return 0;
    
    // Asume que el formato es $X.XXX,XX o $X,XXX.XX
    // Quita todo lo que no sea número, coma o punto
    let limpio = precioString.replace(/[^\d.,]/g, ''); 
    // Si usa coma como separador decimal, conviértela a punto (para parseFloat)
    if (limpio.includes(',')) {
        limpio = limpio.replace('.', '').replace(',', '.');
    }
    
    return parseFloat(limpio) || 0;
};


export default function Carrito() {
    const { cart, setCart } = useCart();

    const calcularTotal = () =>
        // Usamos la función limpiarPrecio en item.price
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
                            
                            {/* IMAGEN Y DETALLES PRINCIPALES*/}
                            <div className="d-flex align-items-center flex-grow-1">
                                {/* Asegúrate de que item.image sea la propiedad correcta */}
                                <img 
                                    src={item.image || '/img/logo1.png'} 
                                    alt={item.nombre || 'Producto'} 
                                    style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8, marginRight: 15 }} 
                                />
                                
                                {/* Nombre y Precio Unitario */}
                                <div className="text-start">
                                    <h6 className="mb-1 fw-bold">{item.nombre || 'Producto sin nombre'}</h6>
                                    <small className="text-muted">
                                        {/* Mostramos item.price (el string formateado) */}
                                        Precio unitario: {item.price || '$0'} 
                                    </small>
                                </div>
                            </div>

                            {/* CONTROLES DE CANTIDAD */}
                            <div className="d-flex align-items-center my-2 my-md-0 mx-md-3">
                                <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => disminuir(item.id)}>-</button>
                                <span className="mx-2 fw-bold">{item.cantidad || 0}</span>
                                <button className="btn btn-sm btn-outline-secondary ms-2" onClick={() => aumentar(item.id)}>+</button>
                            </div>

                            {/*  SUBTOTAL Y ELIMINAR */}
                            <div className="d-flex align-items-center">
                                <div className="text-end me-3">
                                    <small className="text-muted">Subtotal:</small>
                                    <div className="fw-bold">
                                        {/* Usamos limpiarPrecio para calcular el subtotal */}
                                        ${ ( limpiarPrecio(item.price) * (item.cantidad || 0) ).toLocaleString('es-CL') }
                                    </div>
                                </div>

                                {/* Botón de Eliminar */}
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
                    <button className="btn btn-pink btn-lg" id="checkout-btn">
                        Finalizar compra
                    </button>
                </div>
            )}
        </div>
    );
}