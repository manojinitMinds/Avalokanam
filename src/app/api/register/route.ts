import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { store } from "@/lib/store";
import { notifyTherapistNewRegistration } from "@/lib/email-service";
import type { IntakeForm, SessionType, User } from "@/lib/types";
import { parseJsonBody, validateRegistrationPayload } from "@/lib/validation";

export async function POST(request: Request) {
  const parsed = await parseJsonBody<Record<string, unknown>>(request);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const validationError = validateRegistrationPayload(parsed.data);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const body = parsed.data;
  const {
    name,
    email,
    password,
    phone,
    concern,
    sessionType,
    preferredTiming,
    additionalNotes,
    dateOfBirth,
    gender,
    maritalStatus,
    placeOfResidence,
    education,
    employmentStatus,
    alternateContact,
    preferredContactMode,
    referralSource,
  } = body;

  const users = await store.users.getAll();
  const emailNorm = String(email).trim().toLowerCase();
  if (users.some((u) => u.email.toLowerCase() === emailNorm)) {
    return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
  }

  const intakes = await store.intakes.getAll();
  const now = new Date().toISOString();

  const intake: IntakeForm = {
    id: uuidv4(),
    name: String(name).trim(),
    email: emailNorm,
    phone: String(phone).trim(),
    concern: String(concern).trim(),
    sessionType: (sessionType || "individual") as SessionType,
    preferredTiming: String(preferredTiming).trim(),
    additionalNotes: additionalNotes ? String(additionalNotes).trim() : undefined,
    status: "pending",
    createdAt: now,
    dateOfBirth: String(dateOfBirth),
    gender: String(gender),
    maritalStatus: String(maritalStatus),
    placeOfResidence: String(placeOfResidence).trim(),
    education: String(education),
    employmentStatus: String(employmentStatus).trim(),
    alternateContact: alternateContact ? String(alternateContact).trim() : undefined,
    preferredContactMode: String(preferredContactMode),
    referralSource: referralSource ? String(referralSource).trim() : undefined,
    consentAccepted: true,
    consentDate: now,
  };

  const user: User = {
    id: uuidv4(),
    email: intake.email,
    password: String(password),
    name: intake.name,
    role: "client",
    createdAt: now,
    accountStatus: "pending",
  };

  intakes.push(intake);
  users.push(user);

  await store.intakes.save(intakes);
  await store.users.save(users);
  await notifyTherapistNewRegistration(intake.name, intake.email);

  return NextResponse.json({ intake, userId: user.id }, { status: 201 });
}
