"use client";

import { useState } from "react";
import { StockHistoryEntry } from "@/lib/types";
import { TrendingUp, TrendingDown, SlidersHorizontal, History } from "lucide-react";
import clsx from "clsx";

interface Props {
  history: StockHistoryEntry[];
}

const typeConfig = {
  restock: {
    label: "Restock",
    icon: TrendingUp,
    class: "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-100 dark:border-green-800",
  },
  sale: {
    label: "Sale",
    icon: TrendingDown,
    class: "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800",
  },
  adjustment: {
    label: "Adjust",
    icon: SlidersHorizontal,
    class: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-800",
  },
};

function formatTs(ts: string): string {
  return new Date(ts).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryView({ history }: Props) {
  const [filter, setFilter] = useState<"all" | "restock" | "sale" | "adjustment">("all");

  const filtered = filter === "all" ? history : history.filter((h) => h.type === filter);

  return (
    <div className="space-y-4 animate-fadeIn">
      <div>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Stock history</h1>
        <p className="text-sm text-gray-500 mt-0.5">{history.length} log entries</p>
      </div>

      <div className="flex gap-2">
        {(["all", "restock", "sale", "adjustment"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={clsx(
              "px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors border",
              filter === t
                ? "bg-brand-600 text-white border-brand-600"
                : "border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-400">
            <History className="w-8 h-8 mb-2 opacity-40" />
            <p className="text-sm">No history entries yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {filtered.map((entry) => {
              const cfg = typeConfig[entry.type];
              const Icon = cfg.icon;
              return (
                <div key={entry.id} className="flex items-start gap-4 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                  <div className={clsx("mt-0.5 flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-medium flex-shrink-0", cfg.class)}>
                    <Icon className="w-3 h-3" />
                    {cfg.label}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {entry.productName}
                    </p>
                    {entry.note && (
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{entry.note}</p>
                    )}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <span className="font-mono">{entry.before}</span>
                      <span className="text-gray-400 mx-1">→</span>
                      <span className="font-mono font-medium">{entry.after}</span>
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{formatTs(entry.timestamp)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
