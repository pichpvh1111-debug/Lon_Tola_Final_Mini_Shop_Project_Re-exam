import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../../api';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/ConfirmDialog';

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await productApi.getAllAdmin();
      setProducts(response.data);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await productApi.delete(id);
      setProducts(prev => prev.filter(p => p.product_id !== id));
      showToast('Product deleted successfully!');
    } catch (err) {
      showToast('Failed to delete product', 'error');
      console.error(err);
    } finally {
      setDeletingId(null);
      setConfirmDelete(null);
    }
  };

  const getStatusBadge = (status) => (
    <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
  );

  if (loading) return <div className="loading">Loading products...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="admin-products">
      <header className="header">
        <h1>MiniShop Admin</h1>
        <nav>
          <Link to="/" className="cart-link">Home</Link>
        </nav>
      </header>

      <main className="main">
        <div className="admin-header">
          <h2>Product Management</h2>
          <Link to="/admin/product/new" className="btn btn-primary">Add New Product</Link>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.product_id}>
                  <td>{product.product_id}</td>
                  <td>{product.name}</td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                  <td>{getStatusBadge(product.status)}</td>
                  <td className="actions">
                    <Link to={`/admin/product/edit/${product.product_id}`} className="btn btn-secondary btn-small">Edit</Link>
                    <button
                      onClick={() => setConfirmDelete(product)}
                      className="btn btn-danger btn-small"
                      disabled={deletingId === product.product_id}
                    >
                      {deletingId === product.product_id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <p className="no-products">No products found. <Link to="/admin/product/new">Add your first product</Link></p>
          )}
        </div>
      </main>

      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${confirmDelete?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        danger={true}
        onConfirm={() => handleDelete(confirmDelete.product_id)}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

export default AdminProducts;