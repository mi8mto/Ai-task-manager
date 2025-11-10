// app/page.tsx
import { redirect } from "next/navigation";

export default function Home() {
  // сразу перенаправляем на страницу задач
  redirect("/tasks");
}
