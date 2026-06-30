# 🪴 GreenThumb

A Flipkart-style e-commerce storefront for selling **flower pots, plants & gardening supplies**, built with **React + Vite**.

> _Built on the same codebase as the earlier FreshCart demo — rebranded and re-catalogued for a garden store._

## Features

- 🛒 **Product catalog** — 30 items across pots & planters, live plants, seeds & bulbs, tools, and soil/care, with prices, ratings & MRP discounts
- 🔍 **Live search** by product name
- 🗂️ **Category filters** (Pots & Planters, Plants, Seeds & Bulbs, Tools, Soil & Care) + sorting (price, rating, popularity)
- ➕ **Cart** with quantity steppers, persisted in `localStorage` (survives refresh)
- 🧾 **Checkout flow** — bill summary (subtotal, delivery, savings), address form with validation, order confirmation
- 🚚 Free-delivery threshold (₹499) and order ETA
- 📱 Responsive layout, Flipkart-inspired theme with a garden-green accent

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # production build to dist/
npm run preview  # serve the production build
```

## Project structure

```
src/
  data/products.js          # mock catalog + categories
  context/CartContext.jsx   # cart state (reducer + localStorage)
  components/
    Header.jsx              # logo, search, cart button
    CategoryBar.jsx         # category chips
    Hero.jsx               # promo banner
    ProductGrid.jsx / ProductCard.jsx
    CartDrawer.jsx          # cart + checkout + order-placed
    Footer.jsx
  App.jsx                   # search/filter/sort wiring
```

## Notes & next steps

This is a **frontend demo** — there is no real backend, payments, or persistence beyond the browser. To make it production-grade you'd add:

- A backend API (Node/Express, etc.) + database (Postgres/Mongo) for products & orders
- Real product images, inventory/stock tracking
- User accounts & authentication
- A payment gateway (Razorpay / Stripe / UPI)
- Order management & delivery tracking
