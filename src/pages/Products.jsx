import React from 'react';
import ProductCard from '../components/ProductCard';

const products = [
  { id: 1, name: "EX-US Duvet 1", price: "$120", image: "https://via.placeholder.com/300x200" },
  { id: 2, name: "EX-US Duvet 2", price: "$150", image: "https://via.placeholder.com/300x200" },
  { id: 3, name: "Luxury Bedding Set", price: "$200", image: "https://via.placeholder.com/300x200" },
  { id: 4, name: "Premium Pillow Set", price: "$80", image: "https://via.placeholder.com/300x200" },
];

export default function Products() {
  return (
    <div className="container py-5">
      <div className="row">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
