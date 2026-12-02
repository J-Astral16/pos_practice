# pos_practice

A lightweight Point of Sale (POS) web application built with React and Vite for practicing state management, custom hooks, and `localStorage` persistence.

## Features

- **Product Catalog & Filtering:** Browse products by category (`Drinks`, `Food`, `Dessert`, `Snacks`) or search by name.
- **Cart & Pricing:** Add items, adjust quantities, apply percentage discounts, and automatically calculate 12% included VAT and totals in PHP (`₱`).
- **Stock Tracking:** Tracks remaining inventory in real time and persists stock levels in `localStorage`.
- **Cash Payment & Receipts:** Enter cash received or use quick-amount buttons (`Exact`, `₱100`, `₱200`, `₱500`, `₱1000`), calculate change, and view a sale receipt.
- **Sales History:** View completed orders, total revenue, and clear history stored in `localStorage`.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint
- `npm run preview` — Preview the production build
