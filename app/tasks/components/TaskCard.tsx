// app/tasks/components/TaskCard.tsx

"use client";

import React from "react";
import { SafeTask } from "../types";
import PrioritySelect, { Priority } from "./PrioritySelect";
import StatusSelect from "./StatusSelect";

export default function TaskCard({
  task,
  onDelete,
  onUpdate,
}: {
  task: SafeTask;
  onDelete: () => void;
  onUpdate: (t: SafeTask) => void;
}) {
  const updateStatus = async (status: string) => {
    const res = await fetch(`/api/task/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!res.ok) return alert("Ошибка изменения статуса");

    const updated = await res.json();
    onUpdate(updated);
  };

  const updatePriority = async (priority: Priority) => {
    const res = await fetch(`/api/task/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priority }),
    });

    if (!res.ok) return alert("Ошибка изменения приоритета");

    const updated = await res.json();
    onUpdate(updated);
  };

  const deleteTask = async () => {
    if (!confirm("Удалить задачу?")) return;

    const res = await fetch(`/api/task/${task.id}`, { method: "DELETE" });
    if (!res.ok) return alert("Ошибка удаления");

    onDelete();
  };

  return (
    <article
      className="
        bg-white border border-gray-200 shadow-sm 
        hover:shadow-lg transition rounded-2xl p-5
      "
    >
      <div className="flex items-start justify-between">
        <div className="w-full">
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>

          {/* Description */}
          {task.description && (
            <p className="mt-2 text-gray-700 text-sm leading-relaxed">
              {task.description}
            </p>
          )}

          {/* FOOTER: PRIORITY + STATUS */}
          <div className="mt-4 flex items-center justify-between">
            {/* Priority */}
            <PrioritySelect
              value={(task.priority ?? "medium") as Priority}
              onChange={updatePriority}
            />

            {/* Status */}
            <StatusSelect value={task.status} onChange={updateStatus} />
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-2 ml-3">
          <button
            onClick={() => {
              const title = prompt("Новое название", task.title);
              if (!title) return;
              fetch(`/api/task/${task.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title }),
              })
                .then((r) => r.json())
                .then((updated) => onUpdate(updated));
            }}
            className="
      p-2 rounded-lg
      text-gray-500 hover:text-gray-800 
      hover:bg-gray-100
      transition
    "
            title="Редактировать"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5h2m-1-1v2m6 2l-8 8H7v-3l8-8m2-2a2.828 2.828 0 11-4 4l-8 8v4h4l8-8a2.828 2.828 0 114-4z"
              />
            </svg>
          </button>

          <button
            onClick={deleteTask}
            className="
      p-2 rounded-lg
      text-gray-500 hover:text-red-600 
      hover:bg-red-50
      transition
    "
            title="Удалить"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4h6v3m-9 0h12"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
