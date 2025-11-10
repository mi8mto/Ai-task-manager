// app/tasks/components/TaskForm.tsx
"use client";

import React, { useState } from "react";
import PrioritySelect, { Priority } from "./PrioritySelect";
import { SafeTask } from "../types";

export default function TaskForm({
  onCreate,
}: {
  onCreate: (t: SafeTask) => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [loading, setLoading] = useState(false);

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!title.trim()) {
      alert("Введите заголовок");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, priority }),
      });

      if (!res.ok) throw new Error("Create failed");

      const newTask: SafeTask = await res.json();

      onCreate(newTask);

      setTitle("");
      setDescription("");
      setPriority("medium");
    } catch (err) {
      console.error(err);
      alert("Ошибка при создании");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl bg-white p-6 shadow-md border border-gray-200"
    >
      <h2 className="text-xl font-semibold mb-4">Создать задачу</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название задачи..."
        className="w-full border rounded-lg px-4 py-2 mb-3 focus:ring-2 focus:ring-indigo-400 outline-none"
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Описание..."
        className="w-full border rounded-lg px-4 py-3 min-h-[80px] focus:ring-2 focus:ring-indigo-400 outline-none"
      />

      <div className="flex items-center justify-between mt-4">
        <PrioritySelect value={priority} onChange={setPriority} />

        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Добавление..." : "Добавить"}
        </button>
      </div>
    </form>
  );
}
