import { NextResponse } from "next/server";
import { approveBooking, rejectBooking, confirmPayment } from "@/lib/email-service";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const url = new URL(request.url);
  const action = url.pathname.split("/").pop();

  try {
    if (action === "approve") {
      const result = await approveBooking(id);
      return NextResponse.json(result);
    }

    if (action === "reject") {
      const body = await request.json().catch(() => ({}));
      const result = await rejectBooking(id, body.reason);
      return NextResponse.json(result);
    }

    if (action === "confirm-payment") {
      const result = await confirmPayment(id);
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}
