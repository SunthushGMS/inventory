"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  History,
  Tag,
  Sun,
  Moon,
  Monitor,
  BarChart3,
  X,
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "products", label: "Products", icon: Package },
  { key: "categories", label: "Categories", icon: Tag },
  { key: "history", label: "Stock History", icon: History },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
];

interface Props {
  active: string;
  onNavigate: (key: string) => void;
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ active, onNavigate, mobileOpen, onClose }: Props) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const cycles = ["light", "dark", "system"] as const;
  const ThemeIcons = { light: Sun, dark: Moon, system: Monitor };
  const currentTheme = (theme as "light" | "dark" | "system") ?? "system";
  const ThemeIcon = ThemeIcons[currentTheme];

  const nextTheme = () => {
    const idx = cycles.indexOf(currentTheme);
    setTheme(cycles[(idx + 1) % 3]);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <Package className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-gray-900 dark:text-white text-sm tracking-tight">
            InventoryMS
          </span>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => { onNavigate(key); onClose(); }}
            className={clsx(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
              active === key
                ? "bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200"
            )}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </button>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-gray-200 dark:border-gray-800">
        {mounted && (
          <button
            onClick={nextTheme}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
          >
            <ThemeIcon className="w-4 h-4" />
            {currentTheme.charAt(0).toUpperCase() + currentTheme.slice(1)} mode
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
          />
          <aside className="relative w-56 bg-white dark:bg-gray-900 h-full shadow-xl animate-slideIn">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
