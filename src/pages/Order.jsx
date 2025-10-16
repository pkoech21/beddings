import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Card, Button, Form, Spinner } from "react-bootstrap";

export default function Order() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product;

  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  if (!product) {
    return (
      <div className="text-center py-5">
        <h4 className="text-danger">No product selected</h4>
        <Button onClick={() => navigate("/products")}>Go Back</Button>
      </div>
    );
  }

  const handleConfirmPayment = async () => {
    if (!phone) {
      alert("Please enter your M-Pesa phone number.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:5000/api/payments/stkpush", {
        phone,
        amount: product.price,
        productId: product.id || product._id,
      });

      alert("Payment request sent! Please check your phone for the M-Pesa prompt.");
      navigate("/orders");
    } catch (error) {
      console.error("Payment failed:", error);
      alert("Payment initiation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <Card style={{ width: "28rem" }} className="shadow-lg border-0">
        <Card.Img
          variant="top"
          src={`http://localhost:5000/uploads/${product.images[0]}`}
          style={{ height: "250px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title className="fw-bold text-primary">{product.type}</Card.Title>
          <Card.Text>
            <strong>Description:</strong> {product.description}
          </Card.Text>
          <Card.Text className="text-success fw-bold">
            Price: KSh {Number(product.price).toLocaleString()}
          </Card.Text>

          <Form.Group className="mb-3">
            <Form.Label>Enter your M-Pesa Phone Number:</Form.Label>
            <Form.Control
              type="tel"
              placeholder="e.g. 254712345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </Form.Group>

          <div className="text-center">
            <Button
              variant="success"
              onClick={handleConfirmPayment}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" animation="border" /> Processing...
                </>
              ) : (
                "Confirm Payment"
              )}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
