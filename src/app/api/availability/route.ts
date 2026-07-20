import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { generateAvailability } from "@/lib/calendar";

export async function GET() {
  const bookings = await store.bookings.getAll();
  const bookedSlots = bookings
    .filter((b) => b.status !== "rejected")
    .map((b) => ({ date: b.date, time: b.time }));

  const availability = generateAvailability(new Date(), 60, bookedSlots);
  return NextResponse.json(availability);
}
