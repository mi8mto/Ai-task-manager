// app/tasks/components/ui/CustomSelect.tsx
"use client";

import React from "react";

interface Option {
  label: string;
  value: string;
  color?: string;
}

export default function CustomSelect({
  value,
  options,
  onChange,
}: {
  value: string;
  options: Option[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative inline-block">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          appearance-none cursor-pointer
          bg-white border border-gray-200 text-sm
          px-3 py-1.5 pr-8 rounded-xl
          shadow-sm
          transition
          hover:border-gray-300 hover:bg-gray-50
          focus:outline-none focus:ring-2 focus:ring-indigo-300
        "
        style={{ WebkitAppearance: "none" }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      {/* Arrow icon */}
      <svg
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}
