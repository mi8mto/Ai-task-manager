// import { NextResponse } from "next/server";
// import OpenAI from "openai";

// const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// export async function POST(req: Request) {
//   try {
//     const { title } = await req.json();
//     if (!title) {
//       return NextResponse.json({ error: "No title" }, { status: 400 });
//     }

//     const completion = await client.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "user",
//           content: `Сгенерируй краткое описание для задачи: "${title}"`,
//         },
//       ],
//     });

//     const text = completion.choices[0]?.message?.content ?? "";

//     return NextResponse.json({ description: text });
//   } catch (e: any) {
//     console.error("AI ROUTE ERROR:", e);
//     return NextResponse.json({ error: e.message }, { status: 500 });
//   }
// }

// ! без AI
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { title } = await req.json();

    if (!title) {
      return NextResponse.json({ error: "No title" }, { status: 400 });
    }

    // ✅ Заглушка — вместо AI
    const fakeDescription = `Автоматически созданное описание для задачи: "${title}".`;

    return NextResponse.json({ description: fakeDescription });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Stub AI error: " + err.message },
      { status: 500 }
    );
  }
}
