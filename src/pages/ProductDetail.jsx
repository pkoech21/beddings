import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ProductDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product;

  if (!product) {
    return (
      <div className="text-center py-5">
        <h4>Product not found</h4>
        <button className="btn btn-secondary mt-3" onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="row">
        {/* Main Image */}
        <div className="col-md-6 mb-4">
          <img
            src={product.mainImage}
            alt={product.name}
            className="img-fluid rounded shadow-sm"
          />
          {/* Gallery */}
          <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Preview ${i + 1}`}
                className="rounded border"
                style={{ width: "80px", height: "80px", objectFit: "cover", cursor: "pointer" }}
              />
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="col-md-6">
          <h3>{product.name}</h3>
          <p className="text-muted mb-1">Price: ${product.price}</p>
          <p className="mb-1">Size: {product.size}</p>
          <p className="mb-1">Weight: {product.weight}</p>
          <p className="text-muted">{product.description}</p>
          <p
            className={`fw-bold ${
              product.stock === 0 ? "text-danger" : "text-success"
            }`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
          <button
            className="btn btn-primary btn-lg mt-3"
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? "Buy Now" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}
