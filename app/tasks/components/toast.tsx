// app/tasks/components/toast.tsx
"use client";
import React, { useCallback, useState } from "react";

export type ToastItem = {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "error";
};

export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const pushToast = useCallback((t: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, ...t }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 3000);
  }, []);
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  return { toasts, pushToast, removeToast };
}

export function Toast({
  toast,
  onClose,
}: {
  toast: ToastItem;
  onClose: () => void;
}) {
  const isError = toast.variant === "error";
  return (
    <div
      className={`w-fit max-w-[90vw] rounded-2xl px-4 py-3 shadow-lg ${
        isError ? "bg-red-600 text-white" : "bg-slate-900 text-white"
      }`}
      role="status"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5">
          <div className="font-semibold">{toast.title}</div>
          {toast.description && (
            <div className="text-sm opacity-90">{toast.description}</div>
          )}
        </div>
        <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100">
          ✕
        </button>
      </div>
    </div>
  );
}
