// app/tasks/page.tsx
import { prisma } from "@/lib/prisma";
import TasksClient from "./components/TasksClient";

export default async function TasksPage() {
  const tasks = await prisma.task.findMany({ orderBy: { createdAt: "desc" } });

  // Приводим даты к строкам (без этого нельзя безопасно прокидывать в клиент)
  const safe = tasks.map((t) => ({
    ...t,
    description: t.description ?? null,
    priority: (t.priority ?? null) as any,
    dueDate: t.dueDate ? t.dueDate.toISOString() : null,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl p-8">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">AI Task Manager</h1>
        </header>

        <TasksClient initialTasks={safe} />
      </div>
    </div>
  );
}
