import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

function Cart() {
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast('Your cart is empty!', 'error');
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="cart">
        <header className="header">
          <h1>MiniShop</h1>
          <nav>
            <Link to="/" className="cart-link">Home</Link>
          </nav>
        </header>
        <main className="main">
          <h2>Shopping Cart</h2>
          <p className="empty-cart">Your cart is empty</p>
          <Link to="/" className="btn btn-primary">Continue Shopping</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="cart">
      <header className="header">
        <h1>MiniShop</h1>
        <nav>
          <Link to="/" className="cart-link">Home</Link>
        </nav>
      </header>

      <main className="main">
        <h2>Shopping Cart</h2>

        <div className="cart-items">
          {cart.map(item => (
            <div key={item.product_id} className="cart-item">
              {item.image_url && (
                <img src={item.image_url} alt={item.name} className="cart-item-image" />
              )}
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-price">${item.price}</p>
              </div>
              <div className="cart-item-quantity">
                <label>Qty: </label>
                <input
                  type="number"
                  min="1"
                  max={item.stock || 99}
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.product_id, parseInt(e.target.value) || 1)}
                  className="quantity-input"
                />
              </div>
              <div className="cart-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                onClick={() => removeFromCart(item.product_id)}
                className="btn btn-danger btn-small"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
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
          <div className="cart-actions">
            <Link to="/" className="btn btn-secondary">Continue Shopping</Link>
            <button onClick={handleCheckout} className="btn btn-primary btn-large">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Cart;