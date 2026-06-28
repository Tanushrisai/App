# ShopElite — Full-Stack E-Commerce Application

A complete, production-ready e-commerce platform with role-based access control, RESTful API, and a React SPA frontend.

---

## 🗂 Project Structure

```
ecommerce/
├── backend/                  # Node.js + Express + MongoDB API
│   ├── models/
│   │   ├── User.js           # User schema (roles: user/admin)
│   │   ├── Product.js        # Product schema with reviews
│   │   ├── Order.js          # Order schema with status history
│   │   └── Cart.js           # Shopping cart schema
│   ├── routes/
│   │   ├── auth.js           # Register, login, profile
│   │   ├── products.js       # CRUD + search + reviews
│   │   ├── cart.js           # Cart management
│   │   ├── orders.js         # Place & track orders
│   │   └── admin.js          # Admin dashboard, order mgmt, user roles
│   ├── middleware/
│   │   └── auth.js           # JWT verify + role-based guards
│   ├── server.js             # Express app entry point
│   ├── seed.js               # Database seeder with sample data
│   ├── .env.example          # Environment variables template
│   └── package.json
│
└── frontend/
    └── public/
        └── index.html        # React SPA (single file, no build step)
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18+
- **MongoDB** running locally OR a MongoDB Atlas URI

### 1. Backend Setup

```bash
cd backend
npm install

# Copy and edit environment variables
cp .env.example .env
# Edit .env: set MONGODB_URI and JWT_SECRET

# Seed the database with sample products and users
npm run seed

# Start the API server
npm start
# Server runs on http://localhost:5000
```

### 2. Frontend

Open `frontend/public/index.html` directly in your browser, or serve it:

```bash
# Option A: Simple Python server
cd frontend/public
python3 -m http.server 3000
# Open http://localhost:3000

# Option B: Use any static file server
npx serve frontend/public
```

---

## 🔐 Demo Accounts (after seeding)

| Role  | Email                 | Password    |
|-------|-----------------------|-------------|
| Admin | admin@store.com       | admin123    |
| User  | jane@example.com      | password123 |
| User  | john@example.com      | password123 |

---

## 📡 API Reference

### Authentication — `/api/auth`

| Method | Endpoint       | Auth | Description           |
|--------|----------------|------|-----------------------|
| POST   | `/register`    | —    | Register new user     |
| POST   | `/login`       | —    | Login → returns JWT   |
| GET    | `/me`          | ✓    | Get current user      |
| PUT    | `/profile`     | ✓    | Update profile/pass   |

### Products — `/api/products`

| Method | Endpoint           | Auth   | Description                    |
|--------|--------------------|--------|--------------------------------|
| GET    | `/`                | —      | List products (filter/sort/page) |
| GET    | `/categories`      | —      | List all categories            |
| GET    | `/:id`             | —      | Get product detail             |
| POST   | `/`                | Admin  | Create product                 |
| PUT    | `/:id`             | Admin  | Update product                 |
| DELETE | `/:id`             | Admin  | Soft-delete product            |
| POST   | `/:id/reviews`     | User   | Add review                     |

**Query params:** `?search=&category=&minPrice=&maxPrice=&sort=newest|price_asc|price_desc|rating&page=&limit=&featured=true`

### Cart — `/api/cart`

| Method | Endpoint        | Auth | Description             |
|--------|-----------------|------|-------------------------|
| GET    | `/`             | ✓    | Get user's cart         |
| POST   | `/`             | ✓    | Add item `{productId, quantity}` |
| PUT    | `/:productId`   | ✓    | Update quantity         |
| DELETE | `/:productId`   | ✓    | Remove item             |
| DELETE | `/`             | ✓    | Clear cart              |

### Orders — `/api/orders`

| Method | Endpoint       | Auth | Description            |
|--------|----------------|------|------------------------|
| POST   | `/`            | ✓    | Place order from cart  |
| GET    | `/my`          | ✓    | Get user's orders      |
| GET    | `/:id`         | ✓    | Get order detail       |
| PUT    | `/:id/cancel`  | ✓    | Cancel order           |

### Admin — `/api/admin`

| Method | Endpoint               | Auth  | Description              |
|--------|------------------------|-------|--------------------------|
| GET    | `/dashboard`           | Admin | Stats + recent orders    |
| GET    | `/orders`              | Admin | All orders (filterable)  |
| PUT    | `/orders/:id/status`   | Admin | Update order status      |
| GET    | `/users`               | Admin | All users                |
| PUT    | `/users/:id/role`      | Admin | Change user role         |

---

## 🗄️ Data Models

### User
```js
{ name, email, password (hashed), role: 'user'|'admin', address, createdAt }
```

### Product
```js
{ name, description, price, comparePrice, category, brand, images[], stock, sku, tags[], reviews[], rating, numReviews, featured, isActive }
```

### Order
```js
{ user, orderItems[{product, name, price, quantity}], shippingAddress, paymentMethod, itemsPrice, shippingPrice, taxPrice, totalPrice, status, statusHistory[], isPaid, isDelivered, trackingNumber }
```

### Cart
```js
{ user, items[{product, quantity, price}], updatedAt }
```

---

## 🧩 Architecture Decisions

- **JWT Auth** — stateless tokens, 7-day expiry, stored in `localStorage`
- **Soft delete** — products set `isActive: false`, never hard-deleted
- **Stock control** — decremented on order, restored on cancel/refund
- **Role guards** — `protect` (any logged-in) + `adminOnly` (admin role)
- **Shipping calc** — free over $100, otherwise $9.99
- **Tax** — 8% of item subtotal

---

## 🔧 Extending the App

### Switch to PostgreSQL/MySQL
Replace Mongoose with `sequelize` + `sequelize-cli`. Define models with `DataTypes` and replace `mongoose.Schema` calls. The route logic remains identical.

### Add Stripe Payments
1. `npm install stripe`
2. Add `POST /api/payments/create-intent` to create a PaymentIntent
3. In frontend: load Stripe.js, use `<CardElement>` to tokenize
4. On confirmation: mark `order.isPaid = true`, store `paymentResult`

### Deploy
- **Backend**: Railway, Render, or EC2. Set env vars in dashboard.
- **Frontend**: Vercel, Netlify, or S3. Update `API` constant to production URL.
- **DB**: MongoDB Atlas free tier works great to start.
