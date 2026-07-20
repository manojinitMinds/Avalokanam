import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { parseJsonBody, validateLoginPayload } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = await parseJsonBody<{ email?: string; password?: string }>(request);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const validationError = validateLoginPayload(parsed.data);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const { email, password } = parsed.data;
  const users = await store.users.getAll();
  const emailNorm = email!.trim().toLowerCase();

  const user = users.find(
    (u) => u.email.toLowerCase() === emailNorm && u.password === password
  );

  if (!user) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const { password: _, ...safeUser } = user;
  return NextResponse.json({
    user: {
      ...safeUser,
      accountStatus: user.accountStatus ?? (user.role === "therapist" ? "active" : "pending"),
    },
  });
}
