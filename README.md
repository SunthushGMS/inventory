<div align="center">

# InventoryMS

### A modern, frontend-only Inventory Management System

Built with **Next.js 14**, **TypeScript**, **Formik + Yup**, **Tailwind CSS**, and **Recharts** — fully functional with **localStorage** persistence, no backend required.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Formik](https://img.shields.io/badge/Formik-%2B%20Yup-2D3748)](https://formik.org/)
[![Recharts](https://img.shields.io/badge/Recharts-Analytics-FF6384)](https://recharts.org/)
[![License](https://img.shields.io/badge/license-MIT-green)](#license)

</div>

---

##  Preview

<table>
  <tr>
    <td width="50%"><img src="./screenshots/dashboard.png" alt="Dashboard" /></td>
    <td width="50%"><img src="./screenshots/analytics.png" alt="Analytics" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Dashboard</b> — at-a-glance inventory stats</sub></td>
    <td align="center"><sub><b>Analytics</b> — visual breakdown by category</sub></td>
  </tr>
</table>

---

##  Features

### Core

| Feature | Description |
|---|---|
|  **Product Management** | Add, edit, and delete products with full Formik + Yup validation |
|  **Auto-generated SKU** | Unique `PRD-XXXXXX` codes generated automatically |
|  **Stock Management** | Restock, record sales, and manually adjust stock levels |
|  **Dashboard** | Summary stats — total products, inventory value, low stock & out-of-stock counts |
|  **Category Management** | Create custom categories with color tagging and live product counts |
|  **Search & Filter** | Search by name or SKU, filter by category and stock status |
|  **Sorting** | Click column headers to sort by name, category, price, or stock |

### Bonus

| Feature | Description |
|---|---|
|  **Stock History Log** | Every change logged with timestamp, before/after values, and notes |
|  **CSV Export** | Download the full product list in one click |
|  **Dark Mode** | Light / Dark / System theme toggle, persisted in `localStorage` |
|  **Analytics Charts** | Bar and pie charts powered by Recharts |
|  **Bulk Actions** | Select multiple products to bulk-delete or bulk-restock |

---

##  Screenshots

<details open>
<summary><b>Dashboard</b> — overview of products, value, and stock alerts</summary>
<br>
<img src="./screenshots/dashboard.png" alt="Dashboard view" width="100%" />
</details>

<details>
<summary><b>Products</b> — searchable, sortable, filterable product table</summary>
<br>
<img src="./screenshots/products.png" alt="Products table" width="100%" />
</details>

<details>
<summary><b>Add Product</b> — Formik + Yup validated product form with auto-SKU</summary>
<br>
<img src="./screenshots/add-product-modal.png" alt="Add product modal" width="100%" />
</details>

<details>
<summary><b>Categories</b> — color-coded category management</summary>
<br>
<img src="./screenshots/categories.png" alt="Categories view" width="100%" />
</details>

<details>
<summary><b>Stock History</b> — full audit log of every stock change</summary>
<br>
<img src="./screenshots/stock-history.png" alt="Stock history log" width="100%" />
</details>

<details>
<summary><b>Analytics</b> — bar & pie charts for category and value distribution</summary>
<br>
<img src="./screenshots/analytics.png" alt="Analytics dashboard" width="100%" />
</details>

---

##  Tech Stack

| Tool | Purpose |
|---|---|
| **Next.js 14** (App Router) | Framework |
| **TypeScript** | Type safety |
| **Tailwind CSS v4** | Styling |
| **Formik + Yup** | Form handling & validation |
| **Recharts** | Analytics charts |
| **next-themes** | Dark mode |
| **lucide-react** | Icons |
| **localStorage** | Data persistence |

---

##  Getting Started

```bash
git clone https://github.com/YOUR_USERNAME/inventory-ms.git
cd inventory-ms
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

---

##  Project Structure

```
inventory-ms/
├── app/
│   ├── globals.css          # Global styles + animations
│   ├── layout.tsx           # Root layout with ThemeProvider
│   └── page.tsx             # Main page orchestrator
├── components/
│   ├── Sidebar.tsx           # Navigation + theme toggle
│   ├── Dashboard.tsx         # Stats cards + category breakdown
│   ├── ProductsTable.tsx     # Product list with search, filter, bulk actions
│   ├── ProductForm.tsx       # Add/edit product modal (Formik + Yup)
│   ├── StockModal.tsx        # Stock adjustment modal (Formik + Yup)
│   ├── CategoriesView.tsx    # Category management (Formik + Yup)
│   ├── HistoryView.tsx       # Stock history log
│   ├── AnalyticsView.tsx     # Recharts analytics
│   ├── ConfirmDialog.tsx     # Delete confirmation modal
│   ├── Toast.tsx             # Toast notifications + useToast hook
│   └── ThemeProvider.tsx     # next-themes wrapper
├── lib/
│   ├── types.ts              # TypeScript interfaces
│   ├── storage.ts             # localStorage helpers + CSV export + SKU generator
│   └── useInventory.ts        # Central state management hook
└── screenshots/               # README preview images
```

---

##  Deploying to Vercel

```bash
npx vercel --prod
```

---

##  License

This project is licensed under the [MIT License](LICENSE).
