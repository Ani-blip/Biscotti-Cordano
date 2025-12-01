import React, { useState, useEffect } from "react"; 
import ProductCard from "../components/ProductCard";
import { useCart } from "../components/CartContext";
import "../css/productos.css";

const API_BASE_URL = "http://localhost:8082/api/v1/products";

export default function Productos() {
  const [productos, setProductos] = useState([]); // 👈 Ahora los productos son un estado
  const [loading, setLoading] = useState(true); // Estado de carga
  
  // Estados de los filtros
  const [checkNavidad, setCheckNavidad] = useState(true);
  const [checkHalloween, setCheckHalloween] = useState(false);

  // Estado para productos filtrados (Inicialmente será la lista completa)
  const [productosFiltrados, setProductosFiltrados] = useState([]);

  // Estado para mensaje global (toast)
  const [mensajeGlobal, setMensajeGlobal] = useState("");

  // Contexto del carrito
  const { addToCart } = useCart();

  // 1. CARGAR PRODUCTOS DEL BACKEND al montar el componente
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(`${API_BASE_URL}/public`);
        if (!response.ok) {
          throw new Error('Error al cargar productos');
        }
        const data = await response.json();
        
        // ⚠️ Nota: Los precios en tu backend son BigDecimal, en tu mock son strings. 
        // Debes ajustar el tipo de dato en tu backend o parsearlo aquí si es necesario.
        // Asumiendo que la respuesta ProductSummaryResponse devuelve name, price, description, imageUrl, id:
        const productosFormateados = data.map(p => ({
            ...p,
            // Renombramos 'imageUrl' a 'image' para que funcione con ProductCard
            image: p.imageUrl,
            // El backend devuelve price como número (BigDecimal), el frontend lo espera como string con '$' para renderizar la card.
            price: `$${p.price.toLocaleString('es-CL')}` // Cambia 'es-CL' si usas otra moneda/formato
        }));

        setProductos(productosFormateados);
        setProductosFiltrados(productosFormateados); // Inicializa los filtrados con todos
      } catch (error) {
        console.error("Fallo la carga de productos:", error);
        // Podrías mostrar un mensaje de error al usuario
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []); // El array vacío asegura que se ejecute solo una vez al inicio


  // 2. MODIFICACIÓN DE LA LÓGICA DE FILTROS
  // Ahora los filtros deben trabajar sobre el estado 'productos' (la lista completa)
  const handleAplicarFiltros = () => {
    // Si la lista principal aún no se ha cargado, no hacemos nada
    if (loading) return; 

    let filtrados = productos;

    // Lógica de filtrado original (necesitarás ajustar esto para usar una propiedad 'category' 
    // en tus productos de backend si quieres un filtrado robusto)
    if (checkNavidad && !checkHalloween) {
      filtrados = productos.filter((p) =>
        p.name.toLowerCase().includes("navidad")
      );
    } else if (!checkNavidad && checkHalloween) {
      filtrados = productos.filter((p) =>
        p.name.toLowerCase().includes("halloween")
      );
    } else if (!checkNavidad && !checkHalloween) {
      filtrados = [];
    }
    
    setProductosFiltrados(filtrados);
  };

  // Limpiar filtros
  const handleLimpiarFiltros = () => {
    setCheckNavidad(false);
    setCheckHalloween(false);
    setProductosFiltrados(productos); // Vuelve a la lista completa
  };

  // Agregar al carrito con mensaje
  const handleAgregarAlCarrito = (producto) => {
    // ⚠️ Importante: El producto que agregas ahora viene del backend, 
    // por lo que tiene precio como STRING (ej: "$7.490").
    // Debes normalizar el precio a un número para que Carrito.jsx pueda hacer cálculos
    const precioNumerico = parseFloat(producto.price.replace('$', '').replace('.', '').replace(',', '.'));

    addToCart({
        id: producto.id,
        nombre: producto.name,
        price: precioNumerico, // Lo guardamos como número para el cálculo en Carrito.jsx
        image: producto.image,
        description: producto.description
    });
    setMensajeGlobal(` ${producto.name} agregado al carrito`);
    setTimeout(() => setMensajeGlobal(""), 2000);
  };

  return (
    <div className="container m-5 pt-5">
      {/* ... (Resto del JSX sin cambios importantes en la estructura) */}
        
      {mensajeGlobal && (
        <div className="toast-mensaje">
          {mensajeGlobal}
        </div>
      )}

      <div className="row">
        {/* Filtro lateral */}
        <div className="col-md-3">
          {/* ... (Controles de filtro) ... */}
        </div>

        {/* Productos */}
        <div className="col-md-9" style={{ marginTop: "60px" }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Nuestros Productos</h2>
            {/* ... (Select de ordenar) ... */}
          </div>
          
          {loading && <p className="text-center mt-5">Cargando productos...</p>}

          <div className="row" id="productos-container">
            <div className="products-grid">
              {!loading && productosFiltrados.length > 0 ? (
                productosFiltrados.map((p) => ( // Usamos 'p.id' como key si viene del backend, pero 'i' sigue siendo seguro si no hay id
                  <ProductCard
                    key={p.id} // 👈 Usamos el ID del backend como key
                    id={p.id}
                    image={p.image}
                    name={p.name}
                    price={p.price} // Mantenemos el string formateado para mostrar en la card
                    description={p.description}
                    onAdd={() => handleAgregarAlCarrito(p)}
                  />
                ))
              ) : (
                !loading && <p className="text-center mt-3">No se encontraron productos.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}