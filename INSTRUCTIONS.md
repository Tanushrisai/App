# ShopElite — How to Run

## Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18 or higher | https://nodejs.org |
| MongoDB | v6+ (Community) | https://www.mongodb.com/try/download/community |

---

## Step 1 — Start MongoDB

### macOS (Homebrew)
```bash
brew services start mongodb-community
```

### Ubuntu / Linux
```bash
sudo systemctl start mongod
```

### Windows
```
Start Menu → MongoDB → Start MongoDB Service
```
Or run: `net start MongoDB` in an Administrator command prompt.

### Verify MongoDB is running:
```bash
mongosh --eval "db.adminCommand('ping')"
# Should print: { ok: 1 }
```

---

## Step 2 — Start the App

### macOS / Linux
```bash
# First run — install deps and seed sample data:
./start.sh --seed

# Subsequent runs:
./start.sh
```

### Windows
```batch
# First run — install deps and seed sample data:
start.bat --seed

# Subsequent runs:
start.bat
```

### Manual (any OS)
```bash
cd backend
npm install          # only needed once
node seed.js         # only needed once — loads sample data
node server.js       # starts the API
```

---

## Step 3 — Open the Frontend

Open this file in any browser (Chrome, Firefox, Safari, Edge):

```
frontend/public/index.html
```

Double-click it in your file explorer, or drag it into a browser window.

> The frontend talks to `http://localhost:5000` by default.
> If you change the backend port, edit the `API` constant at the top of `index.html`.

---

## Demo Accounts

| Role  | Email               | Password    | Access |
|-------|---------------------|-------------|--------|
| Admin | admin@store.com     | admin123    | Full admin panel + all features |
| User  | jane@example.com    | password123 | Shop, cart, orders |
| User  | john@example.com    | password123 | Shop, cart, orders |

---

## What You Can Do

### As a Shopper (User)
- Browse 12 sample products across 5 categories
- Search and filter by category, price range, sort order
- View product details and ratings
- Add items to cart, adjust quantities
- Checkout with shipping address and payment method
- Track order status
- Cancel pending orders

### As an Admin
- View dashboard: revenue, order count, customer count, low-stock alerts
- Manage all orders — update status (Processing → Shipped → Delivered)
- Create, edit, and delete products
- Promote/demote users between User and Admin roles

---

## Project Structure

```
shopelite/
├── INSTRUCTIONS.md          ← You are here
├── start.sh                 ← Mac/Linux launcher
├── start.bat                ← Windows launcher
├── README.md                ← Full API docs
│
├── backend/
│   ├── .env                 ← Environment config (edit if needed)
│   ├── server.js            ← Express app entry
│   ├── seed.js              ← Database seeder
│   ├── models/              ← MongoDB schemas
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/              ← REST API endpoints
│   │   ├── auth.js          ← POST /api/auth/login, /register
│   │   ├── products.js      ← GET/POST/PUT/DELETE /api/products
│   │   ├── cart.js          ← /api/cart
│   │   ├── orders.js        ← /api/orders
│   │   └── admin.js         ← /api/admin/dashboard, orders, users
│   └── middleware/
│       └── auth.js          ← JWT guard + role-based access
│
└── frontend/
    └── public/
        └── index.html       ← Full React SPA (open in browser)
```

---

## Environment Variables (`backend/.env`)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=shopelite_super_secret_jwt_key_2024
JWT_EXPIRE=7d
NODE_ENV=development
```

Change `MONGODB_URI` if you're using MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ecommerce
```

---

## API Quick Reference

```
POST   /api/auth/register         Create account
POST   /api/auth/login            Login → JWT token
GET    /api/auth/me               Current user

GET    /api/products              List products (search/filter/page)
GET    /api/products/:id          Product detail
POST   /api/products              Create product (admin)
PUT    /api/products/:id          Update product (admin)
DELETE /api/products/:id          Delete product (admin)

GET    /api/cart                  Get cart
POST   /api/cart                  Add item
PUT    /api/cart/:productId       Update quantity
DELETE /api/cart/:productId       Remove item

POST   /api/orders                Place order
GET    /api/orders/my             My orders
PUT    /api/orders/:id/cancel     Cancel order

GET    /api/admin/dashboard       Stats + recent orders
GET    /api/admin/orders          All orders
PUT    /api/admin/orders/:id/status   Update order status
GET    /api/admin/users           All users
PUT    /api/admin/users/:id/role  Change user role
```

---

## Troubleshooting

**"Cannot connect to MongoDB"**
→ Make sure MongoDB is running: `mongosh` should open a shell

**"Port 5000 already in use"**
→ Change `PORT=5001` in `backend/.env`, and update `const API = 'http://localhost:5001/api'` in `index.html`

**"Products not loading"**
→ Run `node seed.js` from the `backend/` folder to populate sample data

**CORS errors in browser**
→ Make sure the backend is running on `localhost:5000` before opening the HTML file

---

## Extending

**Add Stripe payments:** `npm install stripe` in backend, create `/api/payments/create-intent`, add Stripe.js to frontend.

**Deploy backend:** Railway, Render, or Fly.io — set env vars in their dashboard.

**Deploy frontend:** Drag `frontend/public/` to Netlify Drop, or push to Vercel. Update the `API` constant to your production URL.

**Switch to PostgreSQL:** Replace `mongoose` with `sequelize` + `pg`. Model methods map 1-to-1.
