import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productApi } from '../api';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, getCartCount } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await productApi.getById(id);
        setProduct(response.data);
      } catch (err) {
        setError('Product not found');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      showToast(`${product.name} added to cart!`);
    }
  };

  if (loading) return <div className="loading">Loading product...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!product) return <div className="error">Product not found</div>;

  return (
    <div className="product-detail">
      <header className="header">
        <h1>MiniShop</h1>
        <nav>
          <Link to="/" className="cart-link">Home</Link>
          <Link to="/cart" className="cart-link">
            Cart ({getCartCount()})
          </Link>
        </nav>
      </header>

      <main className="main">
        <Link to="/" className="back-link">&larr; Back to Products</Link>

        <div className="product-detail-container">
          {product.image_url && (
            <img src={product.image_url} alt={product.name} className="product-detail-image" />
          )}

          <div className="product-detail-info">
            <h2>{product.name}</h2>
            <p className="product-detail-price">${product.price}</p>
            <p className="product-detail-description">{product.description}</p>
            <p className="product-detail-stock">In Stock: {product.stock}</p>

            <div className="quantity-selector">
              <label>Quantity: </label>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.min(parseInt(e.target.value) || 1, product.stock))}
                className="quantity-input"
              />
            </div>

            <div className="product-detail-actions">
              <button
                onClick={handleAddToCart}
                className="btn btn-primary btn-large"
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <Link to="/cart" className="btn btn-secondary btn-large">View Cart</Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProductDetail;