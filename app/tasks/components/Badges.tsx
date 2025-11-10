// app/tasks/components/Badges.tsx
import React from "react";
import type { Priority, Status } from "../types";

export function PriorityBadge({ value }: { value: Priority | null }) {
  if (!value) return null;
  const map: Record<Priority, string> = {
    low: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-rose-100 text-rose-700",
  };
  const label: Record<Priority, string> = {
    low: "Low",
    medium: "Medium",
    high: "High",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${map[value]}`}
    >
      {label[value]}
    </span>
  );
}

export function StatusBadge({ value }: { value: Status }) {
  const map: Record<Status, string> = {
    todo: "bg-slate-200 text-slate-700",
    inProgress: "bg-blue-100 text-blue-700",
    done: "bg-green-100 text-green-700",
  };
  const label: Record<Status, string> = {
    todo: "To-do",
    inProgress: "In progress",
    done: "Done",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${map[value]}`}
    >
      {label[value]}
    </span>
  );
}
