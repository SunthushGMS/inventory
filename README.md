# InventoryMS — Inventory Management System

A full-featured, frontend-only Inventory Management System built with **Next.js 14**, **Formik + Yup**, **Tailwind CSS**, and **localStorage** for persistence.

## Features

### Core Features
- **Product Management** — Add, edit, delete products with full Formik + Yup validation
- **Auto-generated SKU** — Unique `PRD-XXXXXX` codes generated automatically
- **Stock Management** — Restock, record sales, and manually adjust stock levels
- **Dashboard** — Summary stats: total products, inventory value, low stock alerts, out-of-stock count
- **Category Management** — Create custom categories with color pickers, view product counts
- **Search & Filter** — Search by name or SKU, filter by category and stock status
- **Sorting** — Click column headers to sort by name, category, price, or stock

### Bonus Features
- **Stock History Log** — Every change logged with timestamp, before/after values, and notes
- **Export to CSV** — Download full product list
- **Dark Mode** — Light / Dark / System theme toggle, persisted in localStorage
- **Analytics Charts** — Bar and pie charts (Recharts)
- **Bulk Actions** — Select multiple products to bulk-delete or bulk-restock

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Formik + Yup | Form handling & validation |
| Recharts | Analytics charts |
| next-themes | Dark mode |
| lucide-react | Icons |
| localStorage | Data persistence |

## Getting Started

```bash
git clone https://github.com/YOUR_USERNAME/inventory-ms.git
cd inventory-ms
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
inventory-ms/
├── app/
│   ├── globals.css          # Global styles + animations
│   ├── layout.tsx           # Root layout with ThemeProvider
│   └── page.tsx             # Main page orchestrator
├── components/
│   ├── Sidebar.tsx          # Navigation + theme toggle
│   ├── Dashboard.tsx        # Stats cards + category breakdown
│   ├── ProductsTable.tsx    # Product list with search, filter, bulk actions
│   ├── ProductForm.tsx      # Add/edit product modal (Formik + Yup)
│   ├── StockModal.tsx       # Stock adjustment modal (Formik + Yup)
│   ├── CategoriesView.tsx   # Category management (Formik + Yup)
│   ├── HistoryView.tsx      # Stock history log
│   ├── AnalyticsView.tsx    # Recharts analytics
│   ├── ConfirmDialog.tsx    # Delete confirmation modal
│   ├── Toast.tsx            # Toast notifications + useToast hook
│   └── ThemeProvider.tsx    # next-themes wrapper
└── lib/
    ├── types.ts             # TypeScript interfaces
    ├── storage.ts           # localStorage helpers + CSV export + SKU generator
    └── useInventory.ts      # Central state management hook
```

## Deploying to Vercel

```bash
npx vercel --prod
```
