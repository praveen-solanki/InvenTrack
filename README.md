# 📦 Inventory & Order Management System

A production-ready, full-stack application for managing products, customers, and orders with real-time stock validation and atomic transactions.

![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## ✨ Features

- **Inventory Control**: Complete CRUD for Products with SKU uniqueness and stock monitoring.
- **CRM**: Customer relationship management with contact details and order history.
- **Atomic Transactions**: Orders are processed as a single unit of work—all items are validated and stock is deducted only if the entire order is valid.
- **Automated Fulfillment**: Real-time stock deduction upon order placement and restoration upon cancellation.
- **Analytics Dashboard**: Real-time statistics, low-stock alerts, and recent activity monitoring.

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 📋 API Endpoints

| Category | Method | Path | Description |
| :--- | :--- | :--- | :--- |
| **Products** | `GET` | `/api/v1/products/` | List products (paginated) |
| | `POST` | `/api/v1/products/` | Create new product |
| | `GET` | `/api/v1/products/{id}` | Get product details |
| | `PUT` | `/api/v1/products/{id}` | Update product |
| | `DELETE` | `/api/v1/products/{id}` | Delete product |
| **Customers** | `GET` | `/api/v1/customers/` | List customers (paginated) |
| | `POST` | `/api/v1/customers/` | Create new customer |
| | `GET` | `/api/v1/customers/{id}` | Get customer details |
| | `DELETE` | `/api/v1/customers/{id}` | Delete customer |
| **Orders** | `GET` | `/api/v1/orders/` | List orders (paginated) |
| | `POST` | `/api/v1/orders/` | Place new order |
| | `GET` | `/api/v1/orders/{id}` | Get order details |
| | `DELETE` | `/api/v1/orders/{id}` | Cancel/Delete order |

## 🏗️ Business Logic

- **Integrity**: SKU and Email uniqueness are enforced at both the database level (constraints) and API level (validation).
- **Safety**: Inventory cannot drop below zero. Any attempt results in a `400 Bad Request`.
- **Atomicity**: Order creation is wrapped in a transaction. If one item fails (e.g., stock depletion by another user), the entire order rolls back.
- **Consistency**: Cancelling an order automatically restores the respective product quantities to the warehouse.
