import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";

export default function OrderConfirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const orderId = state?.orderId;

  const handlePayment = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/mpesa/stkpush", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          phone: "2547XXXXXXXX", // Replace with user's phone number input
          amount: 1000,          // Replace with actual total order amount
        }),
      });

      const data = await response.json();
      console.log("STK Push Response:", data);

      alert("Check your phone to confirm M-Pesa payment.");
      navigate("/orders"); // Redirect user to My Orders after confirmation
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Payment initiation failed. Please try again.");
    }
  };

  return (
    <div className="container text-center py-5">
      <h2 className="fw-bold text-success">Order Created Successfully!</h2>
      <p className="mt-3 text-muted">
        Order ID: <strong>#{orderId}</strong>
      </p>
      <p className="mt-2">
        Please confirm your payment via M-Pesa to complete your order.
      </p>
      <Button variant="success" size="lg" onClick={handlePayment}>
        Confirm Payment with M-Pesa
      </Button>

      <div className="mt-4">
        <Button variant="outline-secondary" onClick={() => navigate("/products")}>
          Back to Shop
        </Button>
      </div>
    </div>
  );
}
