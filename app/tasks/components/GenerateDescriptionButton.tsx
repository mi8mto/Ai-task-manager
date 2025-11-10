// app/tasks/components/GenerateDescriptionButton.tsx
"use client";
import React, { useState } from "react";

export default function GenerateDescriptionButton({
  title,
  onGenerated,
}: {
  title: string;
  onGenerated: (text: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!title) {
      alert("Введите заголовок задачи для генерации");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error("AI error");
      const json = await res.json();
      const text = json.description ?? "";
      onGenerated(text);
    } catch (e) {
      console.error(e);
      alert("Ошибка генерации от AI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handle}
      disabled={loading}
      className="px-3 py-1 rounded bg-indigo-600 text-white text-sm disabled:opacity-60"
    >
      {loading ? "Генерация..." : "✨ Сгенерировать описание"}
    </button>
  );
}
