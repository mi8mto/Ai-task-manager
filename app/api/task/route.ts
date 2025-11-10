// app/api/task/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  try {
    const { title, description, priority } = await req.json();

    const parsedPriority = ["low", "medium", "high"].includes(priority)
      ? priority
      : null;

    const task = await prisma.task.create({
      data: {
        title,
        description: description ?? "",
        priority: parsedPriority,
        status: "todo",
      },
    });

    return NextResponse.json(task);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
