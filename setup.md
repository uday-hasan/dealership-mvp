# Electronic Items Dealership Management System MVP - Setup Documentation

## Table of Contents
1. [Overview](#overview)
2. [Technology Stack](#technology-stack)
3. [Features](#features)
4. [Prerequisites](#prerequisites)
5. [Installation Instructions](#installation-instructions)
6. [Database Schema](#database-schema)
7. [Configuration](#configuration)
8. [Running the Application](#running-the-application)
9. [Testing Guide](#testing-guide)
10. [API Documentation](#api-documentation)
11. [Troubleshooting](#troubleshooting)
12. [Contributing](#contributing)

---

## Overview

The Electronic Items Dealership Management System MVP is a comprehensive solution designed to streamline operations for electronic item retailers and dealers. This system provides essential functionalities for inventory management, sales tracking, customer relationship management, and reporting.

**Version:** 1.0.0  
**Last Updated:** 2026-01-11

---

## Technology Stack

### Backend
- **Runtime:** Node.js (v18.x or higher)
- **Framework:** Express.js 4.x
- **Language:** JavaScript/TypeScript
- **Database:** PostgreSQL 15.x
- **ORM:** Prisma / Sequelize
- **Authentication:** JWT (jsonwebtoken)
- **Validation:** Joi / Yup

### Frontend
- **Framework:** React 18.x
- **State Management:** Redux Toolkit / Context API
- **UI Library:** Material-UI / Tailwind CSS
- **HTTP Client:** Axios
- **Routing:** React Router v6

### DevOps & Tools
- **Version Control:** Git
- **Package Manager:** npm / yarn
- **Testing:** Jest, Supertest, React Testing Library
- **API Documentation:** Swagger/OpenAPI
- **Environment Management:** dotenv
- **Code Quality:** ESLint, Prettier

---

## Features

### Core Features
- ✅ **Inventory Management**
  - Add, update, and delete electronic items
  - Track stock levels and low-stock alerts
  - Categorize items by type (smartphones, laptops, tablets, accessories, etc.)
  - Serial number tracking for individual items

- ✅ **Sales Management**
  - Create and process sales orders
  - Generate invoices and receipts
  - Track payment status (paid, pending, partial)
  - Sales history and reporting

- ✅ **Customer Management**
  - Customer database with contact information
  - Purchase history tracking
  - Customer loyalty program support

- ✅ **User Authentication & Authorization**
  - Role-based access control (Admin, Manager, Sales Staff)
  - Secure login with JWT tokens
  - Password hashing and security measures

- ✅ **Reporting & Analytics**
  - Sales reports (daily, weekly, monthly)
  - Inventory status reports
  - Revenue analytics
  - Best-selling products tracking

- ✅ **Supplier Management**
  - Supplier database
  - Purchase order management
  - Supplier performance tracking

---

## Prerequisites

Before installing the system, ensure you have the following installed:

- **Node.js:** v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm:** v9.0.0 or higher (comes with Node.js)
- **PostgreSQL:** v15.0 or higher ([Download](https://www.postgresql.org/download/))
- **Git:** Latest version ([Download](https://git-scm.com/downloads))
- **Text Editor:** VS Code, Sublime Text, or your preferred editor

**Optional:**
- **Postman:** For API testing ([Download](https://www.postman.com/downloads/))
- **Docker:** For containerized deployment ([Download](https://www.docker.com/))

---

## Installation Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/uday-hasan/dealership-mvp.git
cd dealership-mvp
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Database Setup

#### Option A: Local PostgreSQL

1. Start PostgreSQL service:
```bash
# Linux/Mac
sudo service postgresql start

# Windows (Command Prompt as Administrator)
net start postgresql-x64-15
```

2. Create database:
```bash
psql -U postgres
CREATE DATABASE dealership_mvp;
CREATE USER dealership_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE dealership_mvp TO dealership_user;
\q
```

#### Option B: Docker PostgreSQL

```bash
docker run --name dealership-postgres \
  -e POSTGRES_DB=dealership_mvp \
  -e POSTGRES_USER=dealership_user \
  -e POSTGRES_PASSWORD=your_secure_password \
  -p 5432:5432 \
  -d postgres:15
```

### 5. Environment Configuration

Create `.env` file in the backend directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
HOST=localhost

# Database Configuration
DATABASE_URL=postgresql://dealership_user:your_secure_password@localhost:5432/dealership_mvp

# JWT Configuration
JWT_SECRET=your_super_secure_jwt_secret_key_change_this_in_production
JWT_EXPIRE=24h
JWT_REFRESH_SECRET=your_refresh_token_secret_key
JWT_REFRESH_EXPIRE=7d

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

Create `.env` file in the frontend directory:

```bash
cd ../frontend
cp .env.example .env
```

Edit frontend `.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=Dealership MVP
REACT_APP_VERSION=1.0.0
```

### 6. Run Database Migrations

```bash
cd backend
npm run migrate
# or if using Prisma
npx prisma migrate dev
```

### 7. Seed Database (Optional)

```bash
npm run seed
```

This will populate the database with sample data including:
- Default admin user
- Sample electronic items
- Sample customers
- Sample transactions

---

## Database Schema

### Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     Users       │       │    Products     │       │   Customers     │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │       │ id (PK)         │       │ id (PK)         │
│ username        │       │ name            │       │ first_name      │
│ email           │       │ sku             │       │ last_name       │
│ password_hash   │       │ category        │       │ email           │
│ role            │       │ price           │       │ phone           │
│ created_at      │       │ cost            │       │ address         │
│ updated_at      │       │ stock_quantity  │       │ created_at      │
└─────────────────┘       │ supplier_id (FK)│       └─────────────────┘
                          │ created_at      │              │
                          │ updated_at      │              │
                          └─────────────────┘              │
                                  │                        │
                                  │                        │
                          ┌─────────────────┐              │
                          │   Sales         │              │
                          ├─────────────────┤              │
                          │ id (PK)         │              │
                          │ customer_id (FK)├──────────────┘
                          │ user_id (FK)    │
                          │ total_amount    │
                          │ payment_status  │
                          │ payment_method  │
                          │ sale_date       │
                          │ created_at      │
                          └─────────────────┘
                                  │
                                  │
                          ┌─────────────────┐
                          │  SaleItems      │
                          ├─────────────────┤
                          │ id (PK)         │
                          │ sale_id (FK)    │
                          │ product_id (FK) │
                          │ quantity        │
                          │ unit_price      │
                          │ subtotal        │
                          └─────────────────┘
```

### Tables Definition

#### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'staff' CHECK (role IN ('admin', 'manager', 'staff')),
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Products Table
```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    sku VARCHAR(50) UNIQUE NOT NULL,
    category VARCHAR(50) NOT NULL,
    brand VARCHAR(100),
    model VARCHAR(100),
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    cost DECIMAL(10, 2),
    stock_quantity INTEGER DEFAULT 0,
    min_stock_level INTEGER DEFAULT 5,
    supplier_id INTEGER REFERENCES suppliers(id),
    warranty_months INTEGER,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Customers Table
```sql
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20) NOT NULL,
    address TEXT,
    city VARCHAR(50),
    postal_code VARCHAR(10),
    loyalty_points INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Sales Table
```sql
CREATE TABLE sales (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(id),
    user_id INTEGER REFERENCES users(id),
    total_amount DECIMAL(10, 2) NOT NULL,
    payment_status VARCHAR(20) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'partial', 'refunded')),
    payment_method VARCHAR(20) CHECK (payment_method IN ('cash', 'card', 'bank_transfer', 'digital')),
    sale_date DATE DEFAULT CURRENT_DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Sale_Items Table
```sql
CREATE TABLE sale_items (
    id SERIAL PRIMARY KEY,
    sale_id INTEGER REFERENCES sales(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Suppliers Table
```sql
CREATE TABLE suppliers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    contact_person VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    website VARCHAR(200),
    rating DECIMAL(3, 2) DEFAULT 0.00,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Configuration

### Backend Configuration

Key configuration files:
- `backend/config/database.js` - Database connection settings
- `backend/config/auth.js` - Authentication middleware
- `backend/config/constants.js` - Application constants

### Frontend Configuration

Key configuration files:
- `frontend/src/config/api.js` - API endpoints configuration
- `frontend/src/config/routes.js` - Application routes

---

## Running the Application

### Development Mode

**Start Backend Server:**
```bash
cd backend
npm run dev
# Server will run on http://localhost:5000
```

**Start Frontend Development Server:**
```bash
cd frontend
npm start
# Application will open at http://localhost:3000
```

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend in Production:**
```bash
cd backend
NODE_ENV=production npm start
```

### Using Docker (Optional)

```bash
docker-compose up -d
```

---

## Testing Guide

### Backend Testing

#### Run All Tests
```bash
cd backend
npm test
```

#### Run Tests with Coverage
```bash
npm run test:coverage
```

#### Run Specific Test Suite
```bash
npm test -- auth.test.js
```

#### Test Structure
```
backend/tests/
├── unit/
│   ├── auth.test.js
│   ├── products.test.js
│   └── sales.test.js
├── integration/
│   ├── api.test.js
│   └── database.test.js
└── setup.js
```

### Frontend Testing

#### Run All Tests
```bash
cd frontend
npm test
```

#### Run Tests in Watch Mode
```bash
npm test -- --watch
```

#### Generate Coverage Report
```bash
npm test -- --coverage
```

### Manual Testing

Default credentials for testing:
- **Admin User:**
  - Username: `admin`
  - Password: `admin123`

- **Manager User:**
  - Username: `manager`
  - Password: `manager123`

- **Staff User:**
  - Username: `staff`
  - Password: `staff123`

### API Testing with Postman

Import the Postman collection:
```bash
backend/docs/postman_collection.json
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer <your_jwt_token>
```

### Endpoints

#### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | User login | No |
| POST | `/auth/refresh` | Refresh token | Yes |
| POST | `/auth/logout` | User logout | Yes |
| GET | `/auth/me` | Get current user | Yes |

#### Products
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/products` | Get all products | Yes |
| GET | `/products/:id` | Get product by ID | Yes |
| POST | `/products` | Create new product | Yes (Admin/Manager) |
| PUT | `/products/:id` | Update product | Yes (Admin/Manager) |
| DELETE | `/products/:id` | Delete product | Yes (Admin) |
| GET | `/products/low-stock` | Get low stock items | Yes |
| GET | `/products/category/:category` | Get by category | Yes |

#### Customers
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/customers` | Get all customers | Yes |
| GET | `/customers/:id` | Get customer by ID | Yes |
| POST | `/customers` | Create new customer | Yes |
| PUT | `/customers/:id` | Update customer | Yes |
| DELETE | `/customers/:id` | Delete customer | Yes (Admin) |
| GET | `/customers/:id/history` | Get purchase history | Yes |

#### Sales
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/sales` | Get all sales | Yes |
| GET | `/sales/:id` | Get sale by ID | Yes |
| POST | `/sales` | Create new sale | Yes |
| PUT | `/sales/:id` | Update sale | Yes |
| DELETE | `/sales/:id` | Delete sale | Yes (Admin) |
| GET | `/sales/report` | Get sales report | Yes |

#### Suppliers
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/suppliers` | Get all suppliers | Yes |
| GET | `/suppliers/:id` | Get supplier by ID | Yes |
| POST | `/suppliers` | Create new supplier | Yes (Admin/Manager) |
| PUT | `/suppliers/:id` | Update supplier | Yes (Admin/Manager) |
| DELETE | `/suppliers/:id` | Delete supplier | Yes (Admin) |

### Request/Response Examples

#### Create Product
**Request:**
```http
POST /api/products
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "iPhone 15 Pro",
  "sku": "IPH15PRO-256-BLK",
  "category": "Smartphone",
  "brand": "Apple",
  "model": "iPhone 15 Pro",
  "description": "Latest iPhone with A17 Pro chip",
  "price": 999.99,
  "cost": 750.00,
  "stock_quantity": 50,
  "min_stock_level": 10,
  "warranty_months": 12
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": 1,
    "name": "iPhone 15 Pro",
    "sku": "IPH15PRO-256-BLK",
    "price": 999.99,
    "stock_quantity": 50,
    "created_at": "2026-01-11T04:08:30.000Z"
  }
}
```

#### Create Sale
**Request:**
```http
POST /api/sales
Content-Type: application/json
Authorization: Bearer <token>

{
  "customer_id": 1,
  "payment_method": "card",
  "payment_status": "paid",
  "items": [
    {
      "product_id": 1,
      "quantity": 1,
      "unit_price": 999.99
    },
    {
      "product_id": 5,
      "quantity": 2,
      "unit_price": 29.99
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Sale completed successfully",
  "data": {
    "id": 1,
    "total_amount": 1059.97,
    "payment_status": "paid",
    "sale_date": "2026-01-11",
    "items": [...]
  }
}
```

---

## Troubleshooting

### Common Issues and Solutions

#### 1. Database Connection Error

**Error:**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solution:**
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists: `psql -U postgres -l`

#### 2. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Find process using the port
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows

# Or change port in .env
PORT=5001
```

#### 3. JWT Token Expired

**Error:**
```json
{
  "success": false,
  "message": "Token expired"
}
```

**Solution:**
- Use refresh token endpoint to get new token
- Login again to get new token pair

#### 4. Migration Fails

**Error:**
```
Error: relation "users" already exists
```

**Solution:**
```bash
# Reset database (WARNING: This deletes all data)
npm run migrate:reset

# Or manually drop tables
psql -U dealership_user -d dealership_mvp
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
\q

# Run migrations again
npm run migrate
```

#### 5. Frontend Can't Connect to Backend

**Error:**
```
Network Error
```

**Solution:**
- Ensure backend server is running
- Check `REACT_APP_API_URL` in frontend `.env`
- Verify CORS settings in backend
- Check browser console for detailed error

#### 6. Low Stock Alerts Not Working

**Solution:**
- Check `min_stock_level` values in products table
- Verify notification service is configured
- Check email settings in backend `.env`

#### 7. File Upload Issues

**Solution:**
- Check `MAX_FILE_SIZE` in `.env`
- Ensure `uploads` directory exists and has write permissions
- Verify file type is allowed

### Debug Mode

Enable debug mode for detailed logs:

**Backend:**
```bash
DEBUG=* npm run dev
```

**Frontend:**
```bash
REACT_APP_DEBUG=true npm start
```

### Logging

Logs are stored in:
- Backend: `backend/logs/app.log`
- Error logs: `backend/logs/error.log`

View logs in real-time:
```bash
tail -f backend/logs/app.log
```

---

## Contributing

### Development Workflow

1. Fork the repository
2. Create feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add some feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit pull request

### Code Style

- Follow ESLint configuration
- Use Prettier for formatting
- Write meaningful commit messages
- Add tests for new features

### Git Commit Convention

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

---

## License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## Support

For issues and questions:
- **GitHub Issues:** https://github.com/uday-hasan/dealership-mvp/issues
- **Email:** support@dealership-mvp.com
- **Documentation:** https://github.com/uday-hasan/dealership-mvp/wiki

---

## Changelog

### Version 1.0.0 (2026-01-11)
- Initial MVP release
- Core inventory management
- Sales processing
- Customer management
- User authentication
- Basic reporting

---

**Happy Coding! 🚀**

*Last updated: 2026-01-11 04:08:30 UTC*
