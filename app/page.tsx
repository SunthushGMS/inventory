"use client";

import { useState, useCallback } from "react";
import { Menu } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import ProductsTable from "@/components/ProductsTable";
import ProductForm from "@/components/ProductForm";
import StockModal from "@/components/StockModal";
import CategoriesView from "@/components/CategoriesView";
import HistoryView from "@/components/HistoryView";
import AnalyticsView from "@/components/AnalyticsView";
import ConfirmDialog from "@/components/ConfirmDialog";
import ToastContainer from "@/components/Toast";
import { useInventory } from "@/lib/useInventory";
import { exportToCSV } from "@/lib/storage";
import { Product } from "@/lib/types";

function useToast() {
  const [toasts, setToasts] = useState<{ id: string; type: "success" | "error" | "warning"; message: string }[]>([]);

  const addToast = useCallback((type: "success" | "error" | "warning", message: string) => {
    const id = `t-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}

export default function Home() {
  const inventory = useInventory();
  const { toasts, addToast, removeToast } = useToast();

  const [page, setPage] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Modals
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [stockProduct, setStockProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);
  const [bulkDeleteIds, setBulkDeleteIds] = useState<string[] | null>(null);

  if (!inventory.mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-6 h-6 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const productCounts = inventory.categories.reduce<Record<string, number>>((acc, c) => {
    acc[c.name] = inventory.products.filter((p) => p.category === c.name).length;
    return acc;
  }, {});

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        active={page}
        onNavigate={setPage}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main className="flex-1 overflow-y-auto scrollbar-thin">
        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-0 z-30">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-semibold text-sm text-gray-900 dark:text-white">InventoryMS</span>
        </div>

        <div className="p-4 sm:p-6 max-w-6xl mx-auto">
          {page === "dashboard" && <Dashboard stats={inventory.stats} />}

          {page === "products" && (
            <ProductsTable
              products={inventory.products}
              categories={inventory.categories}
              onAdd={() => { setEditingProduct(null); setShowProductForm(true); }}
              onEdit={(p) => { setEditingProduct(p); setShowProductForm(true); }}
              onDelete={(id) => {
                const p = inventory.products.find((x) => x.id === id);
                if (p) setDeleteTarget({ id, name: p.name });
              }}
              onDeleteMultiple={(ids) => setBulkDeleteIds(ids)}
              onAdjustStock={(p) => setStockProduct(p)}
              onExportCSV={() => {
                exportToCSV(inventory.products);
                addToast("success", "CSV exported successfully");
              }}
              onBulkRestock={(ids) => {
                inventory.bulkRestock(ids, 10);
                addToast("success", `Restocked ${ids.length} products (+10 each)`);
              }}
            />
          )}

          {page === "categories" && (
            <CategoriesView
              categories={inventory.categories}
              productCounts={productCounts}
              onAdd={(name, color) => {
                const exists = inventory.categories.some(
                  (c) => c.name.toLowerCase() === name.toLowerCase()
                );
                if (exists) {
                  addToast("error", `Category "${name}" already exists`);
                  return;
                }
                inventory.addCategory(name, color);
                addToast("success", `Category "${name}" added`);
              }}
              onDelete={(id) => {
                inventory.deleteCategory(id);
                addToast("success", "Category deleted");
              }}
            />
          )}

          {page === "history" && <HistoryView history={inventory.history} />}

          {page === "analytics" && <AnalyticsView stats={inventory.stats} />}
        </div>
      </main>

      {/* Product form modal */}
      {showProductForm && (
        <ProductForm
          product={editingProduct}
          categories={inventory.categories}
          onSubmit={(data) => {
            if (editingProduct) {
              inventory.updateProduct(editingProduct.id, data);
              addToast("success", `"${data.name}" updated`);
            } else {
              const p = inventory.addProduct(data);
              addToast("success", `"${p.name}" added — SKU: ${p.sku}`);
            }
            setShowProductForm(false);
            setEditingProduct(null);
          }}
          onClose={() => { setShowProductForm(false); setEditingProduct(null); }}
        />
      )}

      {/* Stock modal */}
      {stockProduct && (
        <StockModal
          product={stockProduct}
          onSubmit={(delta, type, note) => {
            const ok = inventory.adjustStock(stockProduct.id, delta, type, note);
            if (ok) {
              const dir = delta > 0 ? "increased" : "decreased";
              addToast("success", `Stock ${dir} by ${Math.abs(delta)} for ${stockProduct.name}`);
            } else {
              addToast("error", "Not enough stock to complete sale");
            }
            setStockProduct(null);
          }}
          onClose={() => setStockProduct(null)}
        />
      )}

      {/* Delete single confirm */}
      {deleteTarget && (
        <ConfirmDialog
          title="Delete product"
          message={`Are you sure you want to delete "${deleteTarget.name}"? This cannot be undone.`}
          onConfirm={() => {
            inventory.deleteProduct(deleteTarget.id);
            addToast("success", `"${deleteTarget.name}" deleted`);
            setDeleteTarget(null);
          }}
          onClose={() => setDeleteTarget(null)}
        />
      )}

      {/* Bulk delete confirm */}
      {bulkDeleteIds && (
        <ConfirmDialog
          title="Delete products"
          message={`Delete ${bulkDeleteIds.length} selected products? This cannot be undone.`}
          onConfirm={() => {
            inventory.deleteMultiple(bulkDeleteIds);
            addToast("success", `${bulkDeleteIds.length} products deleted`);
            setBulkDeleteIds(null);
          }}
          onClose={() => setBulkDeleteIds(null)}
        />
      )}

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
