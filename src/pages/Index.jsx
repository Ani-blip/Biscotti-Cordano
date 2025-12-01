import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/index.css";
import ProductCard from "../components/ProductCard";

// URL para el endpoint público de productos
const API_BASE_URL = "http://localhost:8082/api/v1/products";

// 💡 FUNCIÓN CLAVE: Convierte rutas relativas a absolutas para el servidor 8082
const getFullImageUrl = (path) => {
    // Si la ruta es relativa y comienza con '/', le anteponemos el origen del servidor de productos (8082)
    if (path && path.startsWith('/')) {
        return `http://localhost:8082${path}`;
    }
    // Si ya es una URL completa (http://...) o nula, la devuelve tal cual
    return path; 
};

export default function Index() {
    const [search, setSearch] = useState("");
    const [productos, setProductos] = useState([]); 
    const [loading, setLoading] = useState(true);
    
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchProducts() {
            try {
                // Obtenemos los productos públicos
                const response = await fetch(`${API_BASE_URL}/public`); 
                
                if (!response.ok) {
                    throw new Error('Error al cargar productos');
                }
                
                const data = await response.json();
                
                // Mapear y formatear la respuesta del backend
                const productosFormateados = data.map(p => ({
                    ...p,
                    // CRÍTICO: Usamos la función correctora para asegurar la URL completa
                    image: getFullImageUrl(p.imageUrl || p.image), 
                    price: `$${(p.price || 0).toLocaleString('es-CL')}` 
                }));

                // Limitamos a 4 productos para la página principal
                setProductos(productosFormateados.slice(0, 4)); 
                
            } catch (error) {
                console.error("Fallo la carga de productos:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []); 


    const handleSearch = (e) => {
        e.preventDefault();
        const q = search.trim();
        navigate(q ? `/productos?search=${encodeURIComponent(q)}` : "/productos");
    };

    return (
        <div className="body-with-bars">
            <div className="container mt-5 pt-5">
                <div className="jumbotron text-center my-5">
                    <h1 className="display-4">Bienvenido a Biscotti Cordano</h1>
                    <p className="lead">
                        Tus galletas artesanales favoritas, hechas con amor y los mejores
                        ingredientes.
                    </p>
                    <Link
                        className="btn btn-primary btn-lg"
                        to="/productos"
                        role="button"
                    >
                        Ver Productos
                    </Link>
                </div>
            </div>
            <section className="container mt-5">
                <h2 className="catalog-title">Nuestros Productos Destacados</h2>
                <div className="catalog-divider" />
                
                {loading && <p className="text-center">Cargando productos...</p>}

                {!loading && productos.length > 0 ? (
                    <div className="products-grid">
                        {productos.map((p, i) => (
                            <ProductCard
                                key={p.id || i}
                                image={p.image}
                                name={p.name}
                                price={p.price}
                                description={p.description}
                            />
                        ))}
                    </div>
                ) : (
                    !loading && <p className="text-center">No se encontraron productos para mostrar.</p>
                )}
                
            </section>
            
        </div>
    );
};