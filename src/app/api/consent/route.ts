import { NextResponse } from "next/server";
import { signConsent } from "@/lib/email-service";

export async function POST(request: Request) {
  const { type, id } = await request.json();
  if (!type || !id || (type !== "booking" && type !== "intake")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  try {
    const record = await signConsent(type, id);
    return NextResponse.json(record);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}
