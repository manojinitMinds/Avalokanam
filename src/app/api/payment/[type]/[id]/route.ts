import { NextResponse } from "next/server";
import { confirmPayment, confirmIntakePayment } from "@/lib/email-service";
import { store } from "@/lib/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ type: string; id: string }> }
) {
  const { type, id } = await params;
  if (type === "booking") {
    const bookings = await store.bookings.getAll();
    const booking = bookings.find((b) => b.id === id);
    if (!booking) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ type, record: booking });
  }
  if (type === "intake") {
    const intakes = await store.intakes.getAll();
    const intake = intakes.find((i) => i.id === id);
    if (!intake) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ type, record: intake });
  }
  return NextResponse.json({ error: "Invalid type" }, { status: 400 });
}

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ type: string; id: string }> }
) {
  const { type, id } = await params;
  try {
    if (type === "booking") {
      const bookings = await store.bookings.getAll();
      const booking = bookings.find((b) => b.id === id);
      if (!booking) throw new Error("Booking not found");
      if (!booking.consentSigned) {
        return NextResponse.json(
          { error: "Please complete the consent form first." },
          { status: 400 }
        );
      }
      booking.status = "paid";
      await store.bookings.save(bookings);
      const confirmed = await confirmPayment(id);
      return NextResponse.json(confirmed);
    }
    if (type === "intake") {
      const intakes = await store.intakes.getAll();
      const intake = intakes.find((i) => i.id === id);
      if (!intake) throw new Error("Intake not found");
      if (!intake.consentSigned) {
        return NextResponse.json(
          { error: "Please complete the consent form first." },
          { status: 400 }
        );
      }
      intake.status = "paid";
      await store.intakes.save(intakes);
      const confirmed = await confirmIntakePayment(id);
      return NextResponse.json(confirmed);
    }
    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Payment failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
