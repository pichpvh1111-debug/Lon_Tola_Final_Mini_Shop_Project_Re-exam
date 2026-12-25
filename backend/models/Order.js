const pool = require('../config/db');

class Order {
  static async create(orderData, items) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const { customer_name, customer_email, customer_phone, shipping_address, total_amount } = orderData;
      const [orderResult] = await connection.query(
        'INSERT INTO orders (customer_name, customer_email, customer_phone, shipping_address, total_amount) VALUES (?, ?, ?, ?, ?)',
        [customer_name, customer_email, customer_phone, shipping_address, total_amount]
      );

      const orderId = orderResult.insertId;

      for (const item of items) {
        await connection.query(
          'INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) VALUES (?, ?, ?, ?, ?)',
          [orderId, item.product_id, item.quantity, item.unit_price, item.subtotal]
        );

        // Update product stock
        await connection.query(
          'UPDATE products SET stock = stock - ? WHERE product_id = ?',
          [item.quantity, item.product_id]
        );
      }

      await connection.commit();
      return { order_id: orderId, ...orderData };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    const [orders] = await pool.query('SELECT * FROM orders WHERE order_id = ?', [id]);
    if (orders.length === 0) return null;

    const [items] = await pool.query(
      'SELECT oi.*, p.name, p.image_url FROM order_items oi JOIN products p ON oi.product_id = p.product_id WHERE oi.order_id = ?',
      [id]
    );

    return { ...orders[0], items };
  }
}

module.exports = Order;