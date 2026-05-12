# Savora - Online Food Ordering Prototype

Modern full-stack food delivery prototype built with React, Node.js/Express, and MongoDB.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS + React Router + i18next
- Backend: Node.js + Express + JWT + Multer
- Database: MongoDB + Mongoose

## Features

- Customer storefront with homepage, categories, featured meals, and full menu
- Cart management (add/remove/update quantity) with subtotal/total
- Checkout with simulated online payment and cash on delivery
- Authentication (register/login/logout) with JWT
- Profile page with order history and order status progression
- Admin dashboard:
  - Analytics cards (orders, revenue, delivered count)
  - Manage categories (add/edit/delete)
  - Manage products (add/edit/delete)
  - Upload product images
  - View and update all customer order statuses
- English/Arabic bilingual support with RTL switching
- Responsive, modern UI with cards, gradients, and animations

## Project Structure

```text
electro-food/
  frontend/
    src/
      api/
      components/
      context/
      i18n/
      App.jsx
      main.jsx
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/seedData.js
      server.js
    uploads/
```

## Setup Instructions

### 1) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

Seed creates:
- Admin user: `admin@electrofood.com`
- Password: `Admin@123`
- 15 food items across Pizza, Burgers, Pasta, Drinks, Desserts

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and proxies API to backend.

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `GET /api/products`
- `GET /api/products/featured`
- `GET /api/products/categories`
- `POST /api/orders`
- `GET /api/orders/mine`
- Admin:
  - `POST/PUT/DELETE /api/products`
  - `POST/PUT/DELETE /api/products/categories`
  - `GET /api/orders`
  - `PUT /api/orders/:id/status`
  - `GET /api/orders/stats/summary`

## Notes

- Image upload uses local `backend/uploads`.
- Seed images use Unsplash query URLs for realistic placeholders.
- This is a hiring-style prototype focused on architecture, UX polish, and complete flow coverage.
