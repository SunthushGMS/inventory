"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { Product, Category } from "@/lib/types";
import { X, RefreshCw } from "lucide-react";
import { generateSKU } from "@/lib/storage";
import clsx from "clsx";

interface Props {
  product?: Product | null;
  categories: Category[];
  onSubmit: (values: Omit<Product, "id" | "sku" | "createdAt" | "updatedAt">) => void;
  onClose: () => void;
}

const schema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "At least 2 characters")
    .max(100, "Max 100 characters")
    .required("Product name is required"),
  category: Yup.string().required("Please select a category"),
  price: Yup.number()
    .min(0, "Price cannot be negative")
    .max(10000000, "Price too large")
    .required("Price is required"),
  stock: Yup.number()
    .integer("Must be a whole number")
    .min(0, "Stock cannot be negative")
    .max(1000000, "Stock quantity too large")
    .required("Stock quantity is required"),
});

export default function ProductForm({ product, categories, onSubmit, onClose }: Props) {
  const formik = useFormik({
    initialValues: {
      name: product?.name ?? "",
      category: product?.category ?? "",
      price: product?.price ?? 0,
      stock: product?.stock ?? 0,
    },
    validationSchema: schema,
    onSubmit: (values) => {
      onSubmit({
        name: values.name.trim(),
        category: values.category,
        price: Number(values.price),
        stock: Number(values.stock),
      });
    },
  });

  const inputClass = (field: string) =>
    clsx(
      "w-full px-3 py-2.5 rounded-lg border text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors outline-none",
      formik.touched[field as keyof typeof formik.touched] && formik.errors[field as keyof typeof formik.errors]
        ? "border-red-400 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-800"
        : "border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-800 focus:border-brand-400"
    );

  const errorMsg = (field: string) => {
    const touched = formik.touched[field as keyof typeof formik.touched];
    const error = formik.errors[field as keyof typeof formik.errors];
    return touched && error ? (
      <p className="mt-1 text-xs text-red-500">{error as string}</p>
    ) : null;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md animate-fadeIn">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            {product ? "Edit product" : "Add new product"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={formik.handleSubmit} className="px-6 py-5 space-y-4">
          {/* SKU preview */}
          {!product && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-dashed border-gray-200 dark:border-gray-700">
              <span className="text-xs text-gray-500">SKU will be auto-generated e.g.</span>
              <code className="text-xs font-mono text-brand-600 dark:text-brand-400">
                {generateSKU()}
              </code>
              <RefreshCw className="w-3 h-3 text-gray-400" />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              Product name <span className="text-red-400">*</span>
            </label>
            <input
              {...formik.getFieldProps("name")}
              className={inputClass("name")}
              placeholder="e.g. Wireless Headphones"
            />
            {errorMsg("name")}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              Category <span className="text-red-400">*</span>
            </label>
            <select
              {...formik.getFieldProps("category")}
              className={inputClass("category")}
            >
              <option value="">Select a category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            {errorMsg("category")}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                Price (LKR) <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                {...formik.getFieldProps("price")}
                className={inputClass("price")}
                placeholder="0.00"
              />
              {errorMsg("price")}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
                Stock qty <span className="text-red-400">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="1"
                {...formik.getFieldProps("stock")}
                className={inputClass("stock")}
                placeholder="0"
              />
              {errorMsg("stock")}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="flex-1 px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium transition-colors disabled:opacity-50"
            >
              {product ? "Save changes" : "Add product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
