import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { store } from "@/lib/store";
import type { Reflection, UserRole } from "@/lib/types";
import { parseJsonBody, validateReflectionPayload } from "@/lib/validation";

export async function GET() {
  const reflections = await store.reflections.getAll();
  return NextResponse.json(
    reflections.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );
}

export async function POST(request: Request) {
  const parsed = await parseJsonBody<Record<string, unknown>>(request);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const body = parsed.data;
  const validationError = validateReflectionPayload({
    title: body.title as string | undefined,
    content: body.content as string | undefined,
    authorName: body.authorName as string | undefined,
  });

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const reflections = await store.reflections.getAll();

  const reflection: Reflection = {
    id: uuidv4(),
    authorId: (body.authorId as string) || uuidv4(),
    authorName: String(body.authorName).trim(),
    authorRole: ((body.authorRole as UserRole) || "client") as UserRole,
    title: String(body.title).trim(),
    content: String(body.content).trim(),
    createdAt: new Date().toISOString(),
  };

  reflections.push(reflection);
  await store.reflections.save(reflections);

  return NextResponse.json(reflection, { status: 201 });
}
