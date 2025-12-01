import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// 1. URL del Servicio de Productos (Puerto 8082)
const API_BASE_URL = "http://localhost:8082/api/v1/products";

// 2. Función auxiliar para arreglar las URLs de las imágenes
const getFullImageUrl = (path) => {
  if (path && path.startsWith('/')) {
    return `http://localhost:8082${path}`;
  }
  return path;
};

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
      
      // 3. Petición directa al endpoint de búsqueda pública en 8082
      const response = await fetch(`${API_BASE_URL}/public/search?name=${encodeURIComponent(searchTerm)}`);
      
      if (!response.ok) throw new Error("Error en búsqueda");
      
      const data = await response.json();

      // 4. Formatear datos (especialmente la imagen)
      const results = data.map(p => ({
          ...p,
          image: getFullImageUrl(p.imageUrl || p.image) // Corregimos la imagen aquí
      }));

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
    // Navegar al detalle del producto (asegúrate de tener esta ruta definida)
    navigate(`/producto/${productId}`); 
    // O si prefieres ir al catálogo filtrado por ese nombre:
    // navigate(`/productos?search=${encodeURIComponent(searchTerm)}`);
    
    setShowSuggestions(false);
    setSearchTerm("");
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(price || 0);
  };

  return (
    <div className="position-relative" style={{ width: "100%", maxWidth: "400px" }}>
      <form onSubmit={handleSearch} className="d-flex">
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            onBlur={() => {
              // Delay para permitir el click en las sugerencias
              setTimeout(() => setShowSuggestions(false), 200);
            }}
          />
          <button className="btn btn-outline-success" type="submit">
            <i className="bi bi-search"></i> Buscar
          </button>
        </div>
      </form>

      {/* --- Menú de Sugerencias --- */}
      {showSuggestions && suggestions.length > 0 && (
        <div 
          className="position-absolute w-100 bg-white border rounded shadow-lg mt-1"
          style={{ zIndex: 1000, maxHeight: "400px", overflowY: "auto" }}
        >
          <div className="list-group list-group-flush">
            {suggestions.map((product) => (
              <button
                key={product.id}
                className="list-group-item list-group-item-action text-start"
                onClick={() => handleSuggestionClick(product.id)}
                style={{ cursor: "pointer", border: "none", padding: "10px" }}
              >
                <div className="d-flex align-items-center">
                  <img
                    src={product.image || "/img/logo1.png"}
                    alt={product.name}
                    style={{
                      width: "40px",
                      height: "40px",
                      objectFit: "cover",
                      borderRadius: "4px",
                      marginRight: "10px"
                    }}
                    onError={(e) => e.target.src = "/img/logo1.png"}
                  />
                  <div className="flex-grow-1">
                    <div className="fw-bold" style={{ fontSize: "0.9rem" }}>{product.name}</div>
                    <small className="text-muted" style={{ fontSize: "0.8rem" }}>
                      {product.category}
                    </small>
                  </div>
                  <div className="text-end">
                    <div className="fw-bold text-primary" style={{ fontSize: "0.9rem" }}>
                      {formatPrice(product.price)}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          {/* Botón ver todos */}
          <div className="p-2 text-center border-top bg-light">
            <small 
                className="text-primary fw-bold" 
                style={{ cursor: "pointer" }}
                onMouseDown={() => { // onMouseDown ocurre antes que onBlur
                    navigate(`/productos?search=${encodeURIComponent(searchTerm)}`);
                    setShowSuggestions(false);
                }}
            >
              Ver todos los resultados
            </small>
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && showSuggestions && (
        <div className="position-absolute w-100 bg-white border rounded shadow-sm mt-1 p-2 text-center">
          <div className="spinner-border spinner-border-sm text-secondary" role="status"></div>
        </div>
      )}

      {/* Sin resultados */}
      {showSuggestions && !loading && searchTerm.length >= 2 && suggestions.length === 0 && (
        <div className="position-absolute w-100 bg-white border rounded shadow-sm mt-1 p-2 text-center">
          <small className="text-muted">No se encontraron productos.</small>
        </div>
      )}
    </div>
  );
}