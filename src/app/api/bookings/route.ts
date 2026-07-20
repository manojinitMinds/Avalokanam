import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { store } from "@/lib/store";
import { notifyTherapistNewBooking } from "@/lib/email-service";
import type { Booking, SessionType } from "@/lib/types";
import { parseJsonBody, validateBookingPayload } from "@/lib/validation";

export async function GET() {
  const bookings = await store.bookings.getAll();
  return NextResponse.json(bookings);
}

export async function POST(request: Request) {
  const parsed = await parseJsonBody<Record<string, unknown>>(request);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const body = parsed.data;
  const validationError = validateBookingPayload({
    clientName: body.clientName as string | undefined,
    clientEmail: body.clientEmail as string | undefined,
    clientPhone: body.clientPhone as string | undefined,
    date: body.date as string | undefined,
    time: body.time as string | undefined,
    sessionType: body.sessionType as string | undefined,
  });

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const bookings = await store.bookings.getAll();

  const booking: Booking = {
    id: uuidv4(),
    clientName: String(body.clientName).trim(),
    clientEmail: String(body.clientEmail).trim().toLowerCase(),
    clientPhone: String(body.clientPhone).trim(),
    date: String(body.date).trim(),
    time: String(body.time).trim(),
    sessionType: body.sessionType as SessionType,
    concern: body.concern ? String(body.concern).trim() : undefined,
    notes: body.notes ? String(body.notes).trim() : undefined,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  bookings.push(booking);
  await store.bookings.save(bookings);
  await notifyTherapistNewBooking(booking.clientName, booking.date, booking.time);

  return NextResponse.json(booking, { status: 201 });
}
