"use client";

import { useState, useEffect, useCallback } from "react";
import {
  getProducts,
  saveProducts,
  getCategories,
  saveCategories,
  getHistory,
  generateSKU,
  generateId,
  addHistoryEntry,
} from "@/lib/storage";
import { Product, Category, StockHistoryEntry } from "@/lib/types";

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [history, setHistory] = useState<StockHistoryEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProducts(getProducts());
    setCategories(getCategories());
    setHistory(getHistory());
    setMounted(true);
  }, []);

  const refreshHistory = useCallback(() => {
    setHistory(getHistory());
  }, []);

  const addProduct = useCallback(
    (data: Omit<Product, "id" | "sku" | "createdAt" | "updatedAt">) => {
      const product: Product = {
        ...data,
        id: generateId(),
        sku: generateSKU(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updated = [product, ...products];
      setProducts(updated);
      saveProducts(updated);
      addHistoryEntry({
        productId: product.id,
        productName: product.name,
        type: "restock",
        quantity: product.stock,
        before: 0,
        after: product.stock,
        note: "Initial stock",
      });
      refreshHistory();
      return product;
    },
    [products, refreshHistory]
  );

  const updateProduct = useCallback(
    (id: string, data: Partial<Omit<Product, "id" | "sku" | "createdAt">>) => {
      const updated = products.map((p) =>
        p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
      );
      setProducts(updated);
      saveProducts(updated);
    },
    [products]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      saveProducts(updated);
    },
    [products]
  );

  const deleteMultiple = useCallback(
    (ids: string[]) => {
      const updated = products.filter((p) => !ids.includes(p.id));
      setProducts(updated);
      saveProducts(updated);
    },
    [products]
  );

  const adjustStock = useCallback(
    (
      productId: string,
      delta: number,
      type: "restock" | "sale" | "adjustment",
      note = ""
    ) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return false;
      const newStock = Math.max(0, product.stock + delta);
      if (delta < 0 && product.stock + delta < 0) return false;
      const updated = products.map((p) =>
        p.id === productId
          ? { ...p, stock: newStock, updatedAt: new Date().toISOString() }
          : p
      );
      setProducts(updated);
      saveProducts(updated);
      addHistoryEntry({
        productId,
        productName: product.name,
        type,
        quantity: Math.abs(delta),
        before: product.stock,
        after: newStock,
        note,
      });
      refreshHistory();
      return true;
    },
    [products, refreshHistory]
  );

  const bulkRestock = useCallback(
    (ids: string[], quantity: number) => {
      const updated = products.map((p) =>
        ids.includes(p.id)
          ? { ...p, stock: p.stock + quantity, updatedAt: new Date().toISOString() }
          : p
      );
      ids.forEach((id) => {
        const p = products.find((x) => x.id === id);
        if (p) {
          addHistoryEntry({
            productId: id,
            productName: p.name,
            type: "restock",
            quantity,
            before: p.stock,
            after: p.stock + quantity,
            note: "Bulk restock",
          });
        }
      });
      setProducts(updated);
      saveProducts(updated);
      refreshHistory();
    },
    [products, refreshHistory]
  );

  const addCategory = useCallback(
    (name: string, color: string) => {
      const cat: Category = {
        id: `cat-${generateId()}`,
        name,
        color,
      };
      const updated = [...categories, cat];
      setCategories(updated);
      saveCategories(updated);
      return cat;
    },
    [categories]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      const updated = categories.filter((c) => c.id !== id);
      setCategories(updated);
      saveCategories(updated);
    },
    [categories]
  );

  const stats = {
    totalProducts: products.length,
    totalValue: products.reduce((sum, p) => sum + p.price * p.stock, 0),
    totalStock: products.reduce((sum, p) => sum + p.stock, 0),
    outOfStock: products.filter((p) => p.stock === 0).length,
    lowStock: products.filter((p) => p.stock > 0 && p.stock <= 10).length,
    categoryBreakdown: categories.map((cat) => ({
      ...cat,
      count: products.filter((p) => p.category === cat.name).length,
      value: products
        .filter((p) => p.category === cat.name)
        .reduce((sum, p) => sum + p.price * p.stock, 0),
    })),
  };

  return {
    products,
    categories,
    history,
    stats,
    mounted,
    addProduct,
    updateProduct,
    deleteProduct,
    deleteMultiple,
    adjustStock,
    bulkRestock,
    addCategory,
    deleteCategory,
  };
}
