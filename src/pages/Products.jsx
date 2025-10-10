import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "EX-US Duvet 1",
    price: "120",
    stock: 7,
    size: "Queen",
    weight: "2.5 kg",
    description: "Soft and fluffy duvet imported from the US, perfect for cold nights.",
    mainImage: "https://via.placeholder.com/400x300?text=EX-US+Duvet+1",
    images: [
      "https://via.placeholder.com/400x300?text=Side+View",
      "https://via.placeholder.com/400x300?text=Folded",
      "https://via.placeholder.com/400x300?text=Material+Texture",
    ],
  },
  {
    id: 2,
    name: "Luxury Bedding Set",
    price: "200",
    stock: 10,
    size: "King",
    weight: "3.0 kg",
    description: "Luxurious bedding set with premium microfiber material.",
    mainImage: "https://via.placeholder.com/400x300?text=Luxury+Bedding",
    images: [
      "https://via.placeholder.com/400x300?text=Pillow+Cover",
      "https://via.placeholder.com/400x300?text=Fabric+Detail",
      "https://via.placeholder.com/400x300?text=Bed+Setup",
    ],
  },
];

export default function Products() {
  return (
    <div className="container py-5">
      <div className="row">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
