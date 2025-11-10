// app/api/task/[id]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // ✅ params — это Promise → нужно await
    const { id } = await context.params;

    const data = await req.json();

    const updated = await prisma.task.update({
      where: { id: Number(id) },
      data,
    });

    return NextResponse.json(updated);
  } catch (e: any) {
    console.error("UPDATE ERROR:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    await prisma.task.delete({
      where: { id: Number(id) },
    });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("DELETE ERROR:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
