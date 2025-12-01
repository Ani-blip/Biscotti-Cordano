import React from "react";
import "../css/productcard.css"; 

export default function ProductCard({ id, image, name, price, description, onAdd }) {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-img" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price}</p>
        <p className="product-description">{description}</p>
        <button className="btn btn-primary btn-sm mt-2" onClick={onAdd}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}
