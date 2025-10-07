import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cart.length === 0) return <div className="container py-5"><h3>Your cart is empty</h3></div>;

  return (
    <div className="container py-5">
      <h2 className="mb-4">Your Cart</h2>
      {cart.map(item => (
        <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
          <div>{item.name} - {item.price}</div>
          <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <div className="mt-4">
        <button className="btn btn-success me-2" onClick={handleCheckout}>Checkout</button>
        <button className="btn btn-secondary" onClick={clearCart}>Clear Cart</button>
      </div>
    </div>
  );
}
