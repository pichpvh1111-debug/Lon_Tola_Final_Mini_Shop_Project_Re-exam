# MiniShop - E-Commerce Website

A mini e-commerce website built with React (frontend) and Node.js/Express (backend) with MySQL database.

## Features

### Public Pages
- **Home Page** - Browse products with name, price, description. View details and add to cart.
- **Product Detail Page** - Full product info with quantity selector and add to cart.
- **Cart Page** - List items with quantity, subtotal, total. Update/remove items. Checkout button.
- **Checkout Page** - Guest checkout form (name, email, phone, address). Saves order to database.
- **Order Confirmation Page** - Shows order ID, items, and total.

### Admin Pages
- **Admin Product List** - List all products with ID, name, price, stock, status. Add/Edit/Delete.
- **Admin Product Form** - Create/edit products with name, description, price, stock, image URL, status.

## Tech Stack

- **Frontend**: React 18, React Router DOM, Axios
- **Backend**: Node.js, Express 5, MySQL2
- **Database**: MySQL

## Prerequisites

- Node.js 18+ and npm
- MySQL Server 8.0+

## Setup Instructions

### 1. Database Setup

1. Install MySQL Server if not already installed
2. Create the database and tables:

```bash
# Option A: Using MySQL command line
mysql -u root -p < backend/database.sql

# Option B: Using MySQL Workbench or any MySQL client
# Open backend/database.sql and execute the queries
```

3. Configure database connection in `backend/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=minishop
PORT=3000
```

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
```

The backend will start on `http://localhost:3000`

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will start on `http://localhost:3000` (React default port 3000, will prompt to use 3001 if 3000 is in use)

### 4. Access the Application

- **Public Site**: http://localhost:3000 (or 3001)
- **Admin Panel**: http://localhost:3000/admin (or 3001/admin)
- **API Health Check**: http://localhost:3000/api/health

## Project Structure

```
minishop/
├── backend/
│   ├── config/
│   │   └── db.js          # MySQL connection pool
│   ├── controllers/
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── models/
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── products.js
│   │   └── orders.js
│   ├── server.js          # Express entry point
│   ├── database.sql       # Database schema
│   ├── .env               # Environment variables (create from .env.example)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api.js         # Axios API client
│   │   ├── context/
│   │   │   └── CartContext.js  # Cart state management
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── ProductDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── OrderConfirmation.js
│   │   │   └── admin/
│   │   │       ├── AdminProducts.js
│   │   │       └── AdminProductForm.js
│   │   ├── App.js         # Routes
│   │   ├── App.css        # Styles
│   │   └── index.js       # Entry point
│   ├── .env               # REACT_APP_API_URL
│   └── package.json
├── package.json           # Root scripts
└── README.md
```

## API Endpoints

### Products (Public)
- `GET /api/products` - Get all active products
- `GET /api/products/:id` - Get product by ID

### Products (Admin)
- `GET /api/products/admin/all` - Get all products (including inactive)
- `POST /api/products/admin` - Create product
- `PUT /api/products/admin/:id` - Update product
- `DELETE /api/products/admin/:id` - Delete product

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order by ID

## Database Schema

```sql
-- Products table
CREATE TABLE products (
    product_id   INT PRIMARY KEY AUTO_INCREMENT,
    name         VARCHAR(100) NOT NULL,
    description  VARCHAR(500),
    price        DECIMAL(10,2) NOT NULL,
    stock        INT NOT NULL,
    image_url    VARCHAR(255),
    status       VARCHAR(10) DEFAULT 'ACTIVE',
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE orders (
    order_id         INT PRIMARY KEY AUTO_INCREMENT,
    customer_name    VARCHAR(100),
    customer_email   VARCHAR(100),
    customer_phone   VARCHAR(20),
    shipping_address VARCHAR(255),
    total_amount     DECIMAL(10,2),
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order Items table
CREATE TABLE order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id      INT,
    product_id    INT,
    quantity      INT,
    unit_price    DECIMAL(10,2),
    subtotal      DECIMAL(10,2),
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);
```

## Development

### Running both frontend and backend

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm start
```

### Building for production

```bash
cd frontend && npm run build
```

## Deployment Notes

1. Set production environment variables
2. Build frontend: `npm run build`
3. Serve static files from backend or use a reverse proxy
4. Use a process manager like PM2 for backend
5. Configure MySQL for production (SSL, connection pooling, etc.)

## License

ISC# Lon_Tola_Final_Mini_Shop_Project_Re-exam
