// app/tasks/components/TasksClient.tsx
"use client";

import React, { useState } from "react";
import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";
import { SafeTask } from "../types";

export default function TasksClient({
  initialTasks,
}: {
  initialTasks: SafeTask[];
}) {
  const [tasks, setTasks] = useState<SafeTask[]>(initialTasks);

  // ✅ Добавить задачу
  const addTask = (task: SafeTask) => {
    setTasks((prev) => [task, ...prev]);
  };

  // ✅ Удалить задачу
  const removeTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // ✅ Обновить задачу
  const updateTask = (updated: SafeTask) => {
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  return (
    <div>
      {/* Передаём addTask в форму */}
      <TaskForm onCreate={addTask} />

      <div className="mt-6 grid gap-4">
        {tasks.length === 0 ? (
          <div className="rounded bg-white p-6 shadow">Нет задач</div>
        ) : (
          tasks.map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              onDelete={() => removeTask(t.id)}
              onUpdate={updateTask}
            />
          ))
        )}
      </div>
    </div>
  );
}
