import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { store } from "@/lib/store";
import { notifyTherapistNewMessage } from "@/lib/email-service";
import type { Message } from "@/lib/types";
import { parseJsonBody, validateContactMessage } from "@/lib/validation";

export async function GET() {
  const messages = await store.messages.getAll();
  return NextResponse.json(
    messages.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );
}

export async function POST(request: Request) {
  const parsed = await parseJsonBody<{
    name?: string;
    email?: string;
    subject?: string;
    content?: string;
    senderName?: string;
    senderEmail?: string;
  }>(request);

  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const body = parsed.data;
  const validationError = validateContactMessage({
    name: body.name ?? body.senderName,
    email: body.email ?? body.senderEmail,
    subject: body.subject,
    content: body.content,
  });

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const messages = await store.messages.getAll();

  const message: Message = {
    id: uuidv4(),
    senderName: String(body.name ?? body.senderName).trim(),
    senderEmail: String(body.email ?? body.senderEmail).trim().toLowerCase(),
    subject: body.subject?.trim() || "General inquiry",
    content: String(body.content).trim(),
    createdAt: new Date().toISOString(),
    read: false,
  };

  messages.push(message);
  await store.messages.save(messages);
  await notifyTherapistNewMessage(message.senderName, message.subject);

  return NextResponse.json(message, { status: 201 });
}
