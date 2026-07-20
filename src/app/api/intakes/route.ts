import { NextResponse } from "next/server";
import { store } from "@/lib/store";

/** Legacy intake listing; new clients should use POST /api/register */
export async function GET() {
  const intakes = await store.intakes.getAll();
  return NextResponse.json(intakes);
}

export async function POST() {
  return NextResponse.json(
    { error: "Please use /register to submit a new client registration." },
    { status: 400 }
  );
}
