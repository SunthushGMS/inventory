"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { Product } from "@/lib/types";
import { X, TrendingUp, TrendingDown } from "lucide-react";
import clsx from "clsx";

interface Props {
  product: Product;
  onSubmit: (delta: number, type: "restock" | "sale" | "adjustment", note: string) => void;
  onClose: () => void;
}

const schema = Yup.object({
  type: Yup.string().oneOf(["restock", "sale", "adjustment"]).required(),
  quantity: Yup.number()
    .integer("Must be whole number")
    .min(1, "At least 1 unit")
    .max(100000, "Too large")
    .required("Quantity is required"),
  note: Yup.string().max(200, "Max 200 chars"),
});

export default function StockModal({ product, onSubmit, onClose }: Props) {
  const formik = useFormik({
    initialValues: { type: "restock" as "restock" | "sale" | "adjustment", quantity: 1, note: "" },
    validationSchema: schema,
    onSubmit: (values) => {
      const delta = values.type === "sale" ? -values.quantity : values.quantity;
      if (values.type === "sale" && values.quantity > product.stock) {
        formik.setFieldError("quantity", `Only ${product.stock} units available`);
        return;
      }
      onSubmit(delta, values.type, values.note);
    },
  });

  const inputClass = (field: string) =>
    clsx(
      "w-full px-3 py-2.5 rounded-lg border text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors outline-none",
      formik.touched[field as keyof typeof formik.touched] && formik.errors[field as keyof typeof formik.errors]
        ? "border-red-400 focus:ring-2 focus:ring-red-200 dark:focus:ring-red-800"
        : "border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-800 focus:border-brand-400"
    );

  const isSale = formik.values.type === "sale";
  const newStock = isSale
    ? product.stock - formik.values.quantity
    : product.stock + Number(formik.values.quantity);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-sm animate-fadeIn">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">Adjust stock</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
          <p className="font-medium text-sm text-gray-900 dark:text-white">{product.name}</p>
          <p className="text-xs text-gray-500 mt-0.5">{product.sku} · Current stock: <strong>{product.stock}</strong></p>
        </div>

        <form onSubmit={formik.handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
              Operation type
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["restock", "sale", "adjustment"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => formik.setFieldValue("type", t)}
                  className={clsx(
                    "px-3 py-2 rounded-lg text-xs font-medium border transition-all capitalize",
                    formik.values.type === t
                      ? t === "sale"
                        ? "bg-red-50 dark:bg-red-900/30 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300"
                        : "bg-brand-50 dark:bg-brand-900/30 border-brand-300 dark:border-brand-700 text-brand-700 dark:text-brand-300"
                      : "border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              Quantity <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              min="1"
              {...formik.getFieldProps("quantity")}
              className={inputClass("quantity")}
            />
            {formik.touched.quantity && formik.errors.quantity && (
              <p className="mt-1 text-xs text-red-500">{formik.errors.quantity}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              Note (optional)
            </label>
            <input
              {...formik.getFieldProps("note")}
              className={inputClass("note")}
              placeholder="e.g. Monthly restock order"
            />
          </div>

          {/* Preview */}
          <div className={clsx(
            "flex items-center justify-between px-4 py-3 rounded-xl text-sm",
            isSale && newStock < 0
              ? "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
              : "bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
          )}>
            <div className="flex items-center gap-2">
              {isSale ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
              <span>New stock level</span>
            </div>
            <strong className="text-gray-900 dark:text-white">
              {Math.max(0, newStock)} units
            </strong>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium transition-colors"
            >
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
