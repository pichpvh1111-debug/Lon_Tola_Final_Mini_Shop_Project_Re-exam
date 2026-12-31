const pool = require('../config/db');

class Product {
  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM products WHERE status = ? ORDER BY created_at DESC', ['ACTIVE']);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM products WHERE product_id = ?', [id]);
    return rows[0];
  }

  static async findAllAdmin() {
    const [rows] = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    return rows;
  }

  static async create(data) {
    const { name, description, price, stock, image_url, status } = data;
    const [result] = await pool.query(
      'INSERT INTO products (name, description, price, stock, image_url, status) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, price, stock, image_url, status || 'ACTIVE']
    );
    return { product_id: result.insertId, ...data };
  }

  static async update(id, data) {
    const { name, description, price, stock, image_url, status } = data;
    await pool.query(
      'UPDATE products SET name = ?, description = ?, price = ?, stock = ?, image_url = ?, status = ? WHERE product_id = ?',
      [name, description, price, stock, image_url, status, id]
    );
    return this.findById(id);
  }

  static async delete(id) {
    await pool.query('DELETE FROM products WHERE product_id = ?', [id]);
    return { message: 'Product deleted' };
  }
}

module.exports = Product;