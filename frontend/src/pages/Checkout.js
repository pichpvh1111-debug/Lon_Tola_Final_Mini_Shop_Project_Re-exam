import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { orderApi } from '../api';

function Checkout() {
  const { cart, getCartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    shipping_address: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart.length, navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.customer_name.trim()) newErrors.customer_name = 'Name is required';
    if (!formData.customer_email.trim()) newErrors.customer_email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.customer_email)) newErrors.customer_email = 'Invalid email format';
    if (!formData.customer_phone.trim()) newErrors.customer_phone = 'Phone is required';
    if (!formData.shipping_address.trim()) newErrors.shipping_address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast('Please fill in all required fields correctly.', 'error');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const items = cart.map(item => ({
        product_id: item.product_id,
        quantity: item.quantity
      }));

      const response = await orderApi.create({
        ...formData,
        items
      });

      clearCart();
      navigate(`/order/${response.data.order_id}`);
    } catch (err) {
      setSubmitError(err.response?.data?.error || 'Failed to place order. Please try again.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout">
        <header className="header">
          <h1>MiniShop</h1>
          <nav>
            <Link to="/" className="cart-link">Home</Link>
          </nav>
        </header>
        <main className="main">
          <h2>Checkout</h2>
          <p>Your cart is empty.</p>
          <Link to="/cart" className="btn btn-primary">View Cart</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="checkout">
      <header className="header">
        <h1>MiniShop</h1>
        <nav>
          <Link to="/" className="cart-link">Home</Link>
          <Link to="/cart" className="cart-link">
            Cart ({cart.length})
          </Link>
        </nav>
      </header>

      <main className="main">
        <h2>Checkout</h2>

        <div className="checkout-container">
          <div className="checkout-form-section">
            <h3>Shipping Information</h3>
            {submitError && <div className="error-message">{submitError}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="customer_name">Full Name *</label>
                <input
                  type="text"
                  id="customer_name"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  className={errors.customer_name ? 'error' : ''}
                />
                {errors.customer_name && <span className="error-text">{errors.customer_name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="customer_email">Email *</label>
                <input
                  type="email"
                  id="customer_email"
                  name="customer_email"
                  value={formData.customer_email}
                  onChange={handleChange}
                  className={errors.customer_email ? 'error' : ''}
                />
                {errors.customer_email && <span className="error-text">{errors.customer_email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="customer_phone">Phone *</label>
                <input
                  type="tel"
                  id="customer_phone"
                  name="customer_phone"
                  value={formData.customer_phone}
                  onChange={handleChange}
                  className={errors.customer_phone ? 'error' : ''}
                />
                {errors.customer_phone && <span className="error-text">{errors.customer_phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="shipping_address">Shipping Address *</label>
                <textarea
                  id="shipping_address"
                  name="shipping_address"
                  value={formData.shipping_address}
                  onChange={handleChange}
                  className={errors.shipping_address ? 'error' : ''}
                  rows="3"
                />
                {errors.shipping_address && <span className="error-text">{errors.shipping_address}</span>}
              </div>

              <button type="submit" className="btn btn-primary btn-large" disabled={submitting}>
                {submitting ? 'Placing Order...' : 'Place Order'}
              </button>
            </form>
          </div>

          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="checkout-items">
              {cart.map(item => (
                <div key={item.product_id} className="checkout-item">
                  <span>{item.name} x {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="checkout-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Checkout;