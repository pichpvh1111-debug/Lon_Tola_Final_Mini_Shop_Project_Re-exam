import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantities, setQuantities] = useState({});
  const { addToCart, getCartCount } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await productApi.getAll();
      setProducts(response.data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getQuantity = (productId) => quantities[productId] || 1;

  const setQuantity = (productId, value, max) => {
    const num = Math.max(1, Math.min(parseInt(value) || 1, max));
    setQuantities(prev => ({ ...prev, [productId]: num }));
  };

  const handleAddToCart = (product) => {
    const qty = getQuantity(product.product_id);
    addToCart(product, qty);
    showToast(`${product.name} (${qty}) added to cart!`);
    setQuantities(prev => ({ ...prev, [product.product_id]: 1 }));
  };

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="home">
      <header className="header">
        <h1>MiniShop</h1>
        <nav>
          <Link to="/cart" className="cart-link">
            Cart ({getCartCount()})
          </Link>
          <Link to="/admin" className="admin-link">Admin</Link>
        </nav>
      </header>

      <main className="main">
        <h2>Products</h2>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.product_id} className="product-card">
              {product.image_url && (
                <img src={product.image_url} alt={product.name} className="product-image" />
              )}
              <h3>{product.name}</h3>
              <p className="product-price">${product.price}</p>
              <p className="product-description">{product.description}</p>
              <div className="card-quantity">
                <label htmlFor={`qty-${product.product_id}`}>Qty:</label>
                <input
                  id={`qty-${product.product_id}`}
                  type="number"
                  min="1"
                  max={product.stock}
                  value={getQuantity(product.product_id)}
                  onChange={(e) => setQuantity(product.product_id, e.target.value, product.stock)}
                  className="quantity-input card-quantity-input"
                  disabled={product.stock === 0}
                />
              </div>
              <div className="product-actions">
                <Link to={`/product/${product.product_id}`} className="btn btn-secondary">View Details</Link>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="btn btn-primary"
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
        {products.length === 0 && <p className="no-products">No products available.</p>}
      </main>
    </div>
  );
}

export default Home;