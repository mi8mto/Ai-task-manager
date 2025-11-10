// app/tasks/components/PrioritySelect.tsx
"use client";

import CustomSelect from "./ui/CustomSelect";

export type Priority = "low" | "medium" | "high";

export default function PrioritySelect({
  value,
  onChange,
}: {
  value: Priority;
  onChange: (p: Priority) => void;
}) {
  return (
    <CustomSelect
      value={value}
      onChange={(v) => onChange(v as Priority)}
      options={[
        { value: "low", label: "🟢 Low" },
        { value: "medium", label: "🟡 Medium" },
        { value: "high", label: "🔴 High" },
      ]}
    />
  );
}
