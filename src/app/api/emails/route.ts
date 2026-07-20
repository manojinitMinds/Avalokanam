import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function GET() {
  const emails = await store.emails.getAll();
  return NextResponse.json(
    emails.sort(
      (a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
    )
  );
}
