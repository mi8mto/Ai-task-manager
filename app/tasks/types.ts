// app/tasks/types.ts
export type SafeTask = {
  id: number;
  title: string;
  description: string | null;
  priority: "low" | "medium" | "high" | null;
  status: "todo" | "inProgress" | "done";
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
};
