export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface StockHistoryEntry {
  id: string;
  productId: string;
  productName: string;
  type: "restock" | "sale" | "adjustment";
  quantity: number;
  before: number;
  after: number;
  note: string;
  timestamp: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export type StockStatus = "all" | "in_stock" | "out_of_stock" | "low_stock";

export interface Filters {
  search: string;
  category: string;
  stockStatus: StockStatus;
}
