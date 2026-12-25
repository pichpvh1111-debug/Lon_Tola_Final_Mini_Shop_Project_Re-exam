-- MiniShop Database Schema
-- Run this in your MySQL database

CREATE DATABASE IF NOT EXISTS minishop;
USE minishop;

-- Table: products
CREATE TABLE IF NOT EXISTS products (
    product_id   INT PRIMARY KEY AUTO_INCREMENT,
    name         VARCHAR(100) NOT NULL,
    description  VARCHAR(500),
    price        DECIMAL(10,2) NOT NULL,
    stock        INT NOT NULL,
    image_url    VARCHAR(255),
    status       VARCHAR(10) DEFAULT 'ACTIVE',
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: orders
CREATE TABLE IF NOT EXISTS orders (
    order_id         INT PRIMARY KEY AUTO_INCREMENT,
    customer_name    VARCHAR(100),
    customer_email   VARCHAR(100),
    customer_phone   VARCHAR(20),
    shipping_address VARCHAR(255),
    total_amount     DECIMAL(10,2),
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: order_items
CREATE TABLE IF NOT EXISTS order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id      INT,
    product_id    INT,
    quantity      INT,
    unit_price    DECIMAL(10,2),
    subtotal      DECIMAL(10,2),
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Sample data for testing
INSERT INTO products (name, description, price, stock, image_url, status) VALUES
('Wireless Headphones', 'High-quality wireless headphones with noise cancellation', 99.99, 50, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', 'ACTIVE'),
('Smart Watch', 'Feature-rich smartwatch with health tracking', 199.99, 30, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', 'ACTIVE'),
('Bluetooth Speaker', 'Portable Bluetooth speaker with 20hr battery life', 49.99, 100, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', 'ACTIVE'),
('USB-C Hub', '7-in-1 USB-C hub with HDMI, USB-A, SD card reader', 39.99, 75, 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400', 'ACTIVE'),
('Mechanical Keyboard', 'RGB mechanical keyboard with hot-swappable switches', 129.99, 25, 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400', 'ACTIVE'),
('Webcam 1080p', 'Full HD webcam with built-in microphone', 59.99, 60, 'https://images.unsplash.com/photo-1587826084252-1f9e8c8b8e8e?w=400', 'ACTIVE');