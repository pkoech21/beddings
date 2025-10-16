import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, Spinner } from 'react-bootstrap';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/orders').then(res => {
      setOrders(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <Spinner animation="border" />;

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">My Orders</h2>
      {orders.length === 0 && <p>No purchased products yet.</p>}
      {orders.map(order => (
        <div key={order.orderId} className="mb-4">
          <h5>Order #{order.orderId} - Total: KSh {order.totalPrice}</h5>
          <div className="d-flex gap-3 flex-wrap">
            {order.items.map(item => (
              <Card key={item.productId} style={{ width: '200px' }}>
                <Card.Img src={`http://localhost:5000/uploads/${item.images[0]}`} />
                <Card.Body>
                  <Card.Title>{item.type}</Card.Title>
                  <Card.Text>
                    Qty: {item.quantity} <br /> Price: KSh {item.price}
                  </Card.Text>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
