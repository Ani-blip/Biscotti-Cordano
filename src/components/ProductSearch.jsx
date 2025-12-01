import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchProducts } from "../utils/productApi";

export default function ProductSearch() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);

  // Buscar productos mientras el usuario escribe
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim().length >= 2) {
        fetchSuggestions();
      } else {
        setSuggestions([]);
      }
    }, 300); // Debounce de 300ms

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchSuggestions = async () => {
    try {
      setLoading(true);
      const results = await searchProducts(searchTerm);
      setSuggestions(results.slice(0, 5)); // Máximo 5 sugerencias
      setShowSuggestions(true);
    } catch (error) {
      console.error("Error al buscar:", error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/productos?search=${encodeURIComponent(searchTerm)}`);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (productId) => {
    navigate(`/producto/${productId}`);
    setShowSuggestions(false);
    setSearchTerm("");
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(price);
  };

  return (
    <div className="position-relative" style={{ maxWidth: "500px" }}>
      <form onSubmit={handleSearch}>
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => {
              if (suggestions.length > 0) {
                setShowSuggestions(true);
              }
            }}
            onBlur={() => {
              // Delay para permitir el click en las sugerencias
              setTimeout(() => setShowSuggestions(false), 200);
            }}
          />
          <button className="btn btn-primary" type="submit">
            <i className="bi bi-search"></i> Buscar
          </button>
        </div>
      </form>

      {/* Sugerencias */}
      {showSuggestions && suggestions.length > 0 && (
        <div 
          className="position-absolute w-100 bg-white border rounded shadow-lg mt-1"
          style={{ zIndex: 1000, maxHeight: "400px", overflowY: "auto" }}
        >
          <div className="list-group list-group-flush">
            {suggestions.map((product) => (
              <button
                key={product.id}
                className="list-group-item list-group-item-action"
                onClick={() => handleSuggestionClick(product.id)}
                style={{ cursor: "pointer", border: "none" }}
              >
                <div className="d-flex align-items-center">
                  <img
                    src={product.imageUrl || "/placeholder-product.jpg"}
                    alt={product.name}
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                      borderRadius: "4px"
                    }}
                    onError={(e) => e.target.src = "/placeholder-product.jpg"}
                  />
                  <div className="ms-3 flex-grow-1">
                    <div className="fw-bold">{product.name}</div>
                    <small className="text-muted">
                      {product.category}
                    </small>
                  </div>
                  <div className="text-end">
                    <div className="fw-bold text-primary">
                      {formatPrice(product.price)}
                    </div>
                    {product.stock > 0 ? (
                      <small className="text-success">En stock</small>
                    ) : (
                      <small className="text-danger">Agotado</small>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="p-2 text-center border-top">
            <button
              className="btn btn-sm btn-link text-decoration-none"
              onClick={() => {
                navigate(`/productos?search=${encodeURIComponent(searchTerm)}`);
                setShowSuggestions(false);
              }}
            >
              Ver todos los resultados para "{searchTerm}"
            </button>
          </div>
        </div>
      )}

      {/* Mensaje de carga */}
      {loading && (
        <div className="position-absolute w-100 bg-white border rounded shadow-sm mt-1 p-3 text-center">
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">Buscando...</span>
          </div>
          <small className="ms-2">Buscando...</small>
        </div>
      )}

      {/* Sin resultados */}
      {showSuggestions && !loading && searchTerm.length >= 2 && suggestions.length === 0 && (
        <div className="position-absolute w-100 bg-white border rounded shadow-sm mt-1 p-3 text-center">
          <small className="text-muted">
            No se encontraron productos para "{searchTerm}"
          </small>
        </div>
      )}
    </div>
  );
}

// Ejemplo de uso en un Navbar:
/*
import ProductSearch from './components/ProductSearch';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <a className="navbar-brand" href="/">Mi Tienda</a>
        
        <div className="d-flex mx-auto">
          <ProductSearch />
        </div>
        
        <ul className="navbar-nav">
          <li className="nav-item">
            <a className="nav-link" href="/productos">Productos</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
*/