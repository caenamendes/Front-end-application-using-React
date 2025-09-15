import React from "react";

export default function ProductCard({ name, price, image, description }) {
  return (
    <div className="card">
      <div className="card-image">
        <img src={image} alt={name} />
      </div>
      <div className="card-body">
        <h3>{name}</h3>
        <p className="price">$ {Number(price).toFixed(2)}</p>
        <p className="desc">{description}</p>
      </div>
    </div>
  );
}