// app/tasks/components/StatusSelect.tsx
"use client";

import CustomSelect from "./ui/CustomSelect";

export type Status = "todo" | "inProgress" | "done";

export default function StatusSelect({
  value,
  onChange,
}: {
  value: Status;
  onChange: (v: Status) => void;
}) {
  return (
    <CustomSelect
      value={value}
      onChange={(v) => onChange(v as Status)}
      options={[
        { value: "todo", label: "To Do" },
        { value: "inProgress", label: "In Progress" },
        { value: "done", label: "Done" },
      ]}
    />
  );
}
