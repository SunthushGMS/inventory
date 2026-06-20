import { Product, StockHistoryEntry, Category } from "./types";

const KEYS = {
  products: "ims_products",
  history: "ims_stock_history",
  categories: "ims_categories",
  theme: "ims_theme",
} as const;

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error("localStorage write failed", key);
  }
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "cat-electronics", name: "Electronics", color: "#3b82f6" },
  { id: "cat-clothing", name: "Clothing", color: "#8b5cf6" },
  { id: "cat-food", name: "Food & Beverage", color: "#22c55e" },
  { id: "cat-furniture", name: "Furniture", color: "#f59e0b" },
  { id: "cat-tools", name: "Tools", color: "#ef4444" },
  { id: "cat-other", name: "Other", color: "#6b7280" },
];

export function getProducts(): Product[] {
  return safeGet<Product[]>(KEYS.products, []);
}

export function saveProducts(products: Product[]): void {
  safeSet(KEYS.products, products);
}

export function getHistory(): StockHistoryEntry[] {
  return safeGet<StockHistoryEntry[]>(KEYS.history, []);
}

export function saveHistory(history: StockHistoryEntry[]): void {
  safeSet(KEYS.history, history);
}

export function getCategories(): Category[] {
  return safeGet<Category[]>(KEYS.categories, DEFAULT_CATEGORIES);
}

export function saveCategories(categories: Category[]): void {
  safeSet(KEYS.categories, categories);
}

export function generateSKU(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `PRD-${num}`;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function addHistoryEntry(
  entry: Omit<StockHistoryEntry, "id" | "timestamp">
): void {
  const history = getHistory();
  const newEntry: StockHistoryEntry = {
    ...entry,
    id: generateId(),
    timestamp: new Date().toISOString(),
  };
  saveHistory([newEntry, ...history].slice(0, 500));
}

export function exportToCSV(products: Product[]): void {
  const headers = [
    "SKU",
    "Name",
    "Category",
    "Price (LKR)",
    "Stock",
    "Status",
    "Created At",
  ];
  const rows = products.map((p) => [
    p.sku,
    `"${p.name.replace(/"/g, '""')}"`,
    `"${p.category}"`,
    p.price.toFixed(2),
    p.stock,
    p.stock === 0 ? "Out of Stock" : p.stock <= 10 ? "Low Stock" : "In Stock",
    new Date(p.createdAt).toLocaleDateString(),
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `inventory_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
