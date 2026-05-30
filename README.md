# 📦 Inventory & Order Management System (InvenTrack)

A production-ready, full-stack application for managing products, customers, and orders with real-time stock validation and atomic transactions.

![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🔗 Project Links
- **GitHub Repository**: [https://github.com/praveen-solanki/InvenTrack](https://github.com/praveen-solanki/InvenTrack)
- **Docker Hub Image**: [praveensolanki04/inventory-backend](https://hub.docker.com/r/praveensolanki04/inventory-backend)
- **Live Frontend**: [https://inven-track-navy.vercel.app](https://inven-track-navy.vercel.app)
- **Live Backend API**: [https://inventory-backend-mv4c.onrender.com](https://inventory-backend-mv4c.onrender.com)

## ✨ Features
- **Inventory Control**: Complete CRUD for Products with SKU uniqueness and stock monitoring.
- **CRM**: Customer relationship management with contact details and order history.
- **Atomic Transactions**: Orders are processed as a single unit of work—all items are validated and stock is deducted only if the entire order is valid.
- **Automated Fulfillment**: Real-time stock deduction upon order placement and restoration upon cancellation.
- **Analytics Dashboard**: Real-time statistics, low-stock alerts, and recent activity monitoring.

## 🚀 Quick Start (Local Setup)

### 1. Clone & Prepare
```bash
git clone https://github.com/praveen-solanki/InvenTrack.git
cd InvenTrack
```

### 2. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Start the backend on port 9999
uvicorn app.main:app --host 0.0.0.0 --port 9999
```

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Start the frontend on port 3333
npm run dev -- --port 3333
```

## 🌐 Local Access
- **Frontend**: [http://localhost:3333](http://localhost:3333)
- **API Health**: [http://localhost:9999/health](http://localhost:9999/health)
- **API Docs (Swagger)**: [http://localhost:9999/docs](http://localhost:9999/docs)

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

## 🔧 Environment Variables

### Backend (.env)
- `DATABASE_URL`: `sqlite:///./inventory.db`
- `BACKEND_CORS_ORIGINS`: `["http://localhost:3333"]`

### Frontend (.env)
- `VITE_API_URL`: `http://localhost:9999/api/v1/`

## 🏗️ Business Logic
- **Integrity**: SKU and Email uniqueness are enforced at both the database level (constraints) and API level (validation).
- **Safety**: Inventory cannot drop below zero. Any attempt results in a `400 Bad Request`.
- **Atomicity**: Order creation is wrapped in a transaction. If one item fails, the entire order rolls back.
- **Consistency**: Cancelling an order automatically restores the respective product quantities.
