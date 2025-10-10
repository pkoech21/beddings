import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/products/${product.id}`, { state: { product } });
  };

  return (
    <div className="col-6 col-md-3 mb-4">
      <div className="card h-100 shadow-sm border-0 rounded-3 overflow-hidden">
        {/* Main Image */}
        <img
          src={product.mainImage}
          className="card-img-top"
          alt={product.name}
          style={{ height: "200px", objectFit: "cover" }}
          onClick={handleViewDetails}
        />

        <div className="card-body text-center">
          <h6 className="card-title">{product.name}</h6>
          <p className="text-muted">${product.price}</p>

          {/* Stock */}
          <p className={`fw-bold ${product.stock === 0 ? "text-danger" : "text-success"}`}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          {/* Button */}
          <button
            className="btn btn-primary btn-sm w-100"
            onClick={handleViewDetails}
            disabled={product.stock === 0}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
