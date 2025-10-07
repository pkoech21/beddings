import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart, clearCart } = useAuth();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    alert("Order placed successfully!");
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) return <div className="container py-5"><h3>No items to checkout</h3></div>;

  return (
    <div className="container py-5">
      <h2 className="mb-4">Checkout</h2>
      <ul className="list-group mb-4">
        {cart.map(item => (
          <li key={item.id} className="list-group-item d-flex justify-content-between">
            {item.name} <span>{item.price}</span>
          </li>
        ))}
      </ul>
      <button className="btn btn-success" onClick={handlePlaceOrder}>Place Order</button>
    </div>
  );
}
