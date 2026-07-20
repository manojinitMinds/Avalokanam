import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const messages = await store.messages.getAll();
  const message = messages.find((m) => m.id === id);
  if (!message) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  message.read = true;
  await store.messages.save(messages);
  return NextResponse.json(message);
}
