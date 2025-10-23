import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/index.css";
import {productos} from "../data/productos";
import ProductCard from "../components/ProductCard";

export default function Index() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    // navega a /productos con query param (o sin query si vacío)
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
          <h2 className="catalog-title">Nuestros Productos</h2>
          <div className="catalog-divider" />

          <div className="products-grid">
            {productos.map((p, i) => (
              <ProductCard
                key={i}
                image={p.image}
                name={p.name}
                price={p.price}
                description={p.description}
              />
            ))}
          </div>
        </section>
        
    </div>
  );
};