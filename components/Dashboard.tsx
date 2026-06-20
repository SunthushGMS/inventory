"use client";

import { Package, DollarSign, AlertTriangle, XCircle } from "lucide-react";

interface Stats {
  totalProducts: number;
  totalValue: number;
  totalStock: number;
  outOfStock: number;
  lowStock: number;
  categoryBreakdown: { id: string; name: string; color: string; count: number; value: number }[];
}

export default function Dashboard({ stats }: { stats: Stats }) {
  const cards = [
    {
      label: "Total products",
      value: stats.totalProducts.toLocaleString(),
      icon: Package,
      color: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
      iconBg: "bg-blue-100 dark:bg-blue-900/40",
    },
    {
      label: "Inventory value",
      value: `LKR ${stats.totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400",
      iconBg: "bg-green-100 dark:bg-green-900/40",
    },
    {
      label: "Low stock alerts",
      value: stats.lowStock.toLocaleString(),
      icon: AlertTriangle,
      color: "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400",
      iconBg: "bg-yellow-100 dark:bg-yellow-900/40",
    },
    {
      label: "Out of stock",
      value: stats.outOfStock.toLocaleString(),
      icon: XCircle,
      color: "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400",
      iconBg: "bg-red-100 dark:bg-red-900/40",
    },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Overview of your inventory</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4"
          >
            <div className={`w-9 h-9 rounded-lg ${c.iconBg} flex items-center justify-center mb-3`}>
              <c.icon className={`w-4 h-4 ${c.color.split(" ")[2]} ${c.color.split(" ")[3]}`} />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{c.label}</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white mt-0.5 leading-tight">
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* Category breakdown */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
          Products by category
        </h2>
        {stats.categoryBreakdown.filter((c) => c.count > 0).length === 0 ? (
          <p className="text-sm text-gray-400 py-4 text-center">No products yet</p>
        ) : (
          <div className="space-y-3">
            {stats.categoryBreakdown
              .filter((c) => c.count > 0)
              .sort((a, b) => b.count - a.count)
              .map((cat) => {
                const max = Math.max(...stats.categoryBreakdown.map((c) => c.count));
                const pct = max > 0 ? (cat.count / max) * 100 : 0;
                return (
                  <div key={cat.id}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {cat.name}
                        </span>
                      </div>
                      <span className="text-gray-500">{cat.count} product{cat.count !== 1 ? "s" : ""}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: cat.color }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>

      {/* Total stock */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5">
        <div className="flex items-baseline gap-3">
          <div>
            <p className="text-xs text-gray-500">Total units in stock</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
              {stats.totalStock.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
