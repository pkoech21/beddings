import React from "react";

export default function ProductCard({ product }) {
  const mainImage =
    product.images && product.images.length > 0
      ? `http://localhost:5000/${product.images[0]}`
      : "https://via.placeholder.com/400x300?text=No+Image";

  return (
    <div className="card h-100 shadow-sm border-0 hover-shadow">
      <img
        src={mainImage}
        className="card-img-top rounded-top"
        alt={product.type}
        style={{ height: "220px", objectFit: "cover" }}
      />
      <div className="card-body text-center">
        <h5 className="fw-bold">{product.type}</h5>
        <p className="text-muted small">{product.description}</p>
        <h6 className="text-success fw-bold">
          KES {parseFloat(product.price).toLocaleString()}
        </h6>
        <button className="btn btn-outline-primary btn-sm mt-2 w-100 rounded-pill">
          View Details
        </button>
      </div>
    </div>
  );
}
