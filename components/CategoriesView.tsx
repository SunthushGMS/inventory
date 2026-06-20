"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Category } from "@/lib/types";
import { Plus, Trash2, Tag } from "lucide-react";
import clsx from "clsx";

const PRESET_COLORS = [
  "#3b82f6", "#8b5cf6", "#22c55e", "#f59e0b",
  "#ef4444", "#06b6d4", "#f97316", "#64748b",
  "#ec4899", "#10b981",
];

interface Props {
  categories: Category[];
  productCounts: Record<string, number>;
  onAdd: (name: string, color: string) => void;
  onDelete: (id: string) => void;
}

const schema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "At least 2 characters")
    .max(40, "Max 40 characters")
    .required("Category name is required"),
  color: Yup.string().required("Pick a color"),
});

export default function CategoriesView({ categories, productCounts, onAdd, onDelete }: Props) {
  const [pickedColor, setPickedColor] = useState(PRESET_COLORS[0]);

  const formik = useFormik({
    initialValues: { name: "", color: PRESET_COLORS[0] },
    validationSchema: schema,
    onSubmit: (values, { resetForm }) => {
      onAdd(values.name.trim(), values.color);
      resetForm();
      setPickedColor(PRESET_COLORS[0]);
    },
  });

  const inputClass = (field: string) =>
    clsx(
      "w-full px-3 py-2.5 rounded-lg border text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors outline-none",
      formik.touched[field as keyof typeof formik.touched] && formik.errors[field as keyof typeof formik.errors]
        ? "border-red-400 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-800"
        : "border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-800 focus:border-brand-400"
    );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Categories</h1>
        <p className="text-sm text-gray-500 mt-0.5">{categories.length} categories</p>
      </div>

      {/* Add category form */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
          Add new category
        </h2>
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              Category name <span className="text-red-400">*</span>
            </label>
            <input
              {...formik.getFieldProps("name")}
              className={inputClass("name")}
              placeholder="e.g. Sports & Outdoors"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="mt-1 text-xs text-red-500">{formik.errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
              Color
            </label>
            <div className="flex gap-2 flex-wrap">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => { setPickedColor(c); formik.setFieldValue("color", c); }}
                  className={clsx(
                    "w-7 h-7 rounded-full border-2 transition-transform hover:scale-110",
                    pickedColor === c ? "border-gray-700 dark:border-gray-200 scale-110" : "border-transparent"
                  )}
                  style={{ backgroundColor: c }}
                />
              ))}
              <input
                type="color"
                value={formik.values.color}
                onChange={(e) => { formik.setFieldValue("color", e.target.value); setPickedColor(e.target.value); }}
                className="w-7 h-7 rounded-full border border-gray-200 dark:border-gray-700 cursor-pointer"
                title="Custom color"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add category
          </button>
        </form>
      </div>

      {/* Categories list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {categories.map((cat) => {
          const count = productCounts[cat.name] ?? 0;
          return (
            <div
              key={cat.id}
              className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4 flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: cat.color + "20", border: `1.5px solid ${cat.color}40` }}
              >
                <Tag className="w-4 h-4" style={{ color: cat.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-gray-900 dark:text-white truncate">
                  {cat.name}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {count} product{count !== 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={() => onDelete(cat.id)}
                disabled={count > 0}
                title={count > 0 ? "Remove products first" : "Delete category"}
                className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-gray-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
