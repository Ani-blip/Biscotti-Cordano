import React, { useState } from "react";
import { productos } from "../data/productos";
import ProductCard from "../components/ProductCard";
import "../css/productos.css";

export default function Productos() {
  // Estados de los filtros
  const [checkNavidad, setCheckNavidad] = useState(true);
  const [checkHalloween, setCheckHalloween] = useState(false);

  // Estado para productos filtrados
  const [productosFiltrados, setProductosFiltrados] = useState(productos);

  //  Aplicar filtros
  const handleAplicarFiltros = () => {
    let filtrados = productos;

    // Filtrado por categoría
    if (checkNavidad && !checkHalloween) {
      filtrados = productos.filter((p) =>
        p.name.toLowerCase().includes("navidad")
      );
    } else if (!checkNavidad && checkHalloween) {
      filtrados = productos.filter((p) =>
        p.name.toLowerCase().includes("halloween")
      );
    } else if (!checkNavidad && !checkHalloween) {
      filtrados = []; // si ninguna categoría está marcada
    }

    setProductosFiltrados(filtrados);
  };

  //   Limpiar filtros
  const handleLimpiarFiltros = () => {
    setCheckNavidad(false);
    setCheckHalloween(false);
    setProductosFiltrados(productos);
  };

  return (
    <div className="container m-5 pt-5">
      <div className="row">
        {/* Filtro lateral */}
        <div className="col-md-3">
          <div
            className="filter-section sticky-top"
            style={{ marginTop: "138px" }}
          >
            <p className="fw-bold mt-4">Filtrar por</p>
            <p className="fw-bold">Categoría de productos</p>

            {/* Checkboxes */}
            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="checkNavidad"
                checked={checkNavidad}
                onChange={(e) => setCheckNavidad(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="checkNavidad">
                Galletas de Navidad
              </label>
            </div>

            <div className="form-check mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="checkHalloween"
                checked={checkHalloween}
                onChange={(e) => setCheckHalloween(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="checkHalloween">
                Galletas de Halloween
              </label>
            </div>

            <button
              className="btn btn-outline-primary w-100 mt-3"
              onClick={handleAplicarFiltros}
            >
              Aplicar Filtros
            </button>

            <button
              className="btn btn-outline-secondary w-100 mt-2"
              onClick={handleLimpiarFiltros}
            >
              Limpiar Filtros
            </button>
          </div>
        </div>

        {/* Productos */}
        <div className="col-md-9" style={{ marginTop: "60px" }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Nuestros Productos</h2>
            <div>
              <label htmlFor="ordenar">Ordenar por:</label>
              <select
                className="form-select form-select-sm"
                style={{ width: "auto" }}
                id="ordenar"
              >
                <option>Más relevantes</option>
                <option>Menor precio</option>
                <option>Mayor precio</option>
                <option>Más vendidos</option>
              </select>
            </div>
          </div>

          <div className="row" id="productos-container">
            <div className="products-grid">
              {productosFiltrados.length > 0 ? (
                productosFiltrados.map((p, i) => (
                  <ProductCard
                    key={i}
                    image={p.image}
                    name={p.name}
                    price={p.price}
                    description={p.description}
                  />
                ))
              ) : (
                <p className="text-center mt-3">No se encontraron productos.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
