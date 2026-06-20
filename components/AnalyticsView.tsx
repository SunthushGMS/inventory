"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";

interface Props {
  stats: {
    categoryBreakdown: { name: string; color: string; count: number; value: number }[];
    totalProducts: number;
    outOfStock: number;
    lowStock: number;
  };
}

export default function AnalyticsView({ stats }: Props) {
  const catData = stats.categoryBreakdown.filter((c) => c.count > 0);

  const stockStatusData = [
    { name: "Healthy", value: stats.totalProducts - stats.outOfStock - stats.lowStock, color: "#22c55e" },
    { name: "Low stock", value: stats.lowStock, color: "#f59e0b" },
    { name: "Out of stock", value: stats.outOfStock, color: "#ef4444" },
  ].filter((d) => d.value > 0);

  if (stats.totalProducts === 0) {
    return (
      <div className="space-y-4 animate-fadeIn">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Analytics</h1>
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-12 text-center text-gray-400 text-sm">
          Add some products to see analytics
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Analytics</h1>
        <p className="text-sm text-gray-500 mt-0.5">Visual overview of your inventory</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Products per category */}
        {catData.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              Products per category
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={catData} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "none",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                    fontSize: "12px",
                  }}
                  cursor={{ fill: "#f3f4f6" }}
                />
                <Bar dataKey="count" name="Products" radius={[4, 4, 0, 0]}>
                  {catData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Stock status distribution */}
        {stockStatusData.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              Stock status distribution
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={stockStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {stockStatusData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "none",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                    fontSize: "12px",
                  }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Category value */}
        {catData.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5 lg:col-span-2">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              Inventory value by category (LKR)
            </h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={catData}
                margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
                layout="vertical"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "10px",
                    border: "none",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
                    fontSize: "12px",
                  }}
                  formatter={(v) =>
                    [`LKR ${Number(v).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, "Value"]
                  }
                  cursor={{ fill: "#f9fafb" }}
                />
                <Bar dataKey="value" name="Value (LKR)" radius={[0, 4, 4, 0]}>
                  {catData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
