import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderApi } from '../api';

function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const response = await orderApi.getById(id);
        setOrder(response.data);
      } catch (err) {
        setError('Order not found');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadOrder();
  }, [id]);

  if (loading) return <div className="loading">Loading order...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!order) return <div className="error">Order not found</div>;

  return (
    <div className="order-confirmation">
      <header className="header">
        <h1>MiniShop</h1>
        <nav>
          <Link to="/" className="cart-link">Home</Link>
        </nav>
      </header>

      <main className="main">
        <div className="confirmation-container">
          <div className="confirmation-header">
            <h2>Thank you for your order!</h2>
            <p className="order-id">Order ID: #{order.order_id}</p>
          </div>

          <div className="confirmation-details">
            <div className="detail-section">
              <h3>Shipping Information</h3>
              <p><strong>Name:</strong> {order.customer_name}</p>
              <p><strong>Email:</strong> {order.customer_email}</p>
              <p><strong>Phone:</strong> {order.customer_phone}</p>
              <p><strong>Address:</strong> {order.shipping_address}</p>
            </div>

            <div className="detail-section">
              <h3>Order Items</h3>
              <div className="order-items">
                {order.items?.map(item => (
                  <div key={item.order_item_id} className="order-item">
                    <span>{item.name} x {item.quantity}</span>
                    <span>${item.subtotal}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section total-section">
              <h3>Order Total</h3>
              <p className="total-amount">${order.total_amount}</p>
            </div>
          </div>

          <div className="confirmation-actions">
            <Link to="/" className="btn btn-primary btn-large">Continue Shopping</Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrderConfirmation;