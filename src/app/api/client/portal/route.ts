import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export async function GET(request: Request) {
  const email = new URL(request.url).searchParams.get("email");
  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  const normalized = email.toLowerCase();
  const [bookings, intakes, users] = await Promise.all([
    store.bookings.getAll(),
    store.intakes.getAll(),
    store.users.getAll(),
  ]);

  const user = users.find((u) => u.email.toLowerCase() === normalized);
  const clientBookings = bookings.filter(
    (b) => b.clientEmail.toLowerCase() === normalized
  );
  const clientIntake = intakes.find((i) => i.email.toLowerCase() === normalized);

  return NextResponse.json({
    user: user ? { id: user.id, name: user.name, email: user.email, role: user.role, accountStatus: user.accountStatus, resourceIds: user.resourceIds } : null,
    bookings: clientBookings,
    intake: clientIntake || null,
  });
}
