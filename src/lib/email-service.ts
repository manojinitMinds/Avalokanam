import { v4 as uuidv4 } from "uuid";
import { store } from "./store";
import { generatePassword, consentUrl, paymentUrl } from "./utils";
import { therapist } from "./pdf-content";
import type { BookingStatus, EmailNotification } from "./types";

const THERAPIST_NAME = therapist.name;
const THERAPIST_EMAIL = therapist.email;

export async function sendEmail(
  to: string,
  subject: string,
  body: string,
  type: EmailNotification["type"]
) {
  const emails = await store.emails.getAll();
  const notification: EmailNotification = {
    id: uuidv4(),
    to,
    subject,
    body,
    type,
    sentAt: new Date().toISOString(),
  };
  emails.push(notification);
  await store.emails.save(emails);
  return notification;
}

async function activateClientAccount(email: string, name: string) {
  const users = await store.users.getAll();
  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    existing.accountStatus = "active";
    if (!existing.resourceIds?.length) {
      existing.resourceIds = ["res-1", "res-2", "res-3", "res-4"];
    }
    await store.users.save(users);
    return existing;
  }
  const password = generatePassword();
  const user = {
    id: uuidv4(),
    email: email.toLowerCase(),
    password,
    name,
    role: "client" as const,
    createdAt: new Date().toISOString(),
    accountStatus: "active" as const,
    resourceIds: ["res-1", "res-2", "res-4"],
  };
  users.push(user);
  await store.users.save(users);
  return user;
}

export async function notifyTherapistNewRegistration(name: string, email: string) {
  await sendEmail(
    THERAPIST_EMAIL,
    "New Client Registration — Avalokanam",
    `A new client registration was submitted.\n\nName: ${name}\nEmail: ${email}\n\nPlease review in the therapist dashboard.`,
    "onboarding"
  );
}

export async function notifyTherapistNewBooking(clientName: string, date: string, time: string) {
  await sendEmail(
    THERAPIST_EMAIL,
    "New Session Booking Request",
    `New booking request from ${clientName} for ${date} at ${time}. Review in dashboard.`,
    "onboarding"
  );
}

export async function notifyTherapistNewMessage(senderName: string, subject: string) {
  await sendEmail(
    THERAPIST_EMAIL,
    `Let's Connect: ${subject}`,
    `New message from ${senderName}. View in dashboard Messages tab.`,
    "onboarding"
  );
}

export async function approveBooking(bookingId: string) {
  const bookings = await store.bookings.getAll();
  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) throw new Error("Booking not found");

  const password = generatePassword();
  const payLink = paymentUrl("booking", bookingId);
  const consentLink = consentUrl("booking", bookingId);

  booking.status = "approved";
  booking.paymentLink = payLink;
  await store.bookings.save(bookings);

  const users = await store.users.getAll();
  const existingUser = users.find((u) => u.email === booking.clientEmail);
  if (!existingUser) {
    users.push({
      id: uuidv4(),
      email: booking.clientEmail,
      password,
      name: booking.clientName,
      role: "client",
      createdAt: new Date().toISOString(),
      accountStatus: "pending",
    });
    await store.users.save(users);
  }

  await sendEmail(
    booking.clientEmail,
    "Session Approved — Complete Consent & Payment | Avalokanam",
    `Dear ${booking.clientName},\n\nYour session request has been approved.\n\nSession: ${booking.date} at ${booking.time}\nType: ${booking.sessionType}\n\nNext steps:\n1. Consent form: ${consentLink}\n2. Payment: ${payLink}\n3. Dashboard: ${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard\n\nLogin:\nEmail: ${booking.clientEmail}\nPassword: ${password}\n\nWarmly,\n${THERAPIST_NAME}\nII अवलोकनम् II`,
    "consent"
  );

  await sendEmail(
    booking.clientEmail,
    "Payment Link — Avalokanam",
    `Dear ${booking.clientName},\n\nComplete payment here: ${payLink}\n\nSession: ${booking.date} at ${booking.time}\nFee: ${therapist.sessionFee}\n\nThank you,\nAvalokanam`,
    "payment"
  );

  return { booking, password, paymentLink: payLink };
}

export async function rejectBooking(bookingId: string, reason?: string) {
  const bookings = await store.bookings.getAll();
  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) throw new Error("Booking not found");

  booking.status = "rejected";
  booking.therapistNotes = reason;
  await store.bookings.save(bookings);

  await sendEmail(
    booking.clientEmail,
    "Regarding Your Session Request — Avalokanam",
    `Dear ${booking.clientName},\n\nThank you for reaching out. We're unable to accommodate this session at the requested time.\n\n${reason ? `Note: ${reason}\n\n` : ""}You may book another slot or message us via Let's Connect.\n\nWith care,\n${THERAPIST_NAME}`,
    "rejection"
  );

  return booking;
}

export async function approveIntake(intakeId: string) {
  const intakes = await store.intakes.getAll();
  const intake = intakes.find((i) => i.id === intakeId);
  if (!intake) throw new Error("Intake not found");

  const password = generatePassword();
  const payLink = paymentUrl("intake", intakeId);
  const consentLink = consentUrl("intake", intakeId);

  intake.status = "approved";
  intake.paymentLink = payLink;
  await store.intakes.save(intakes);

  const users = await store.users.getAll();
  let user = users.find((u) => u.email === intake.email);
  if (user) {
    user.accountStatus = "pending";
  } else {
    user = {
      id: uuidv4(),
      email: intake.email,
      password,
      name: intake.name,
      role: "client",
      createdAt: new Date().toISOString(),
      accountStatus: "pending",
    };
    users.push(user);
  }
  await store.users.save(users);

  await sendEmail(
    intake.email,
    "Intake Approved — Consent & Payment | Avalokanam",
    `Dear ${intake.name},\n\nYour intake has been reviewed and approved.\n\nNext steps:\n1. Consent: ${consentLink}\n2. Payment: ${payLink}\n3. Book a session: ${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/booking\n4. Dashboard: ${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard\n\nLogin:\nEmail: ${intake.email}\nPassword: ${user.password}\n\nWelcome,\n${THERAPIST_NAME}\nII अवलोकनम् II`,
    "onboarding"
  );

  return { intake, password, paymentLink: payLink };
}

export async function confirmPayment(bookingId: string) {
  const bookings = await store.bookings.getAll();
  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) throw new Error("Booking not found");

  booking.status = "confirmed";
  await store.bookings.save(bookings);

  await activateClientAccount(booking.clientEmail, booking.clientName);

  await sendEmail(
    booking.clientEmail,
    "Session Confirmed — Avalokanam",
    `Dear ${booking.clientName},\n\nPayment received. Your session is confirmed.\n\n${booking.date} at ${booking.time}\n\nYou now have full access to Reflective Space and personalized Resources in your dashboard.\n\nWarmly,\nAvalokanam`,
    "confirmation"
  );

  return booking;
}

export async function confirmIntakePayment(intakeId: string) {
  const intakes = await store.intakes.getAll();
  const intake = intakes.find((i) => i.id === intakeId);
  if (!intake) throw new Error("Intake not found");

  intake.status = "confirmed";
  await store.intakes.save(intakes);

  const users = await store.users.getAll();
  const user = users.find((u) => u.email === intake.email);
  if (user) {
    user.accountStatus = "active";
    if (!user.resourceIds?.length) {
      user.resourceIds = ["res-1", "res-2", "res-3", "res-4"];
    }
    await store.users.save(users);
  }

  await sendEmail(
    intake.email,
    "Payment Confirmed — Welcome to Avalokanam",
    `Dear ${intake.name},\n\nYour payment is confirmed. You now have full portal access:\n- Reflective Space\n- Personalized Resources\n- Session booking\n\nLog in at your dashboard.\n\nWarmly,\n${THERAPIST_NAME}`,
    "confirmation"
  );

  return intake;
}

export async function signConsent(type: "booking" | "intake", id: string) {
  if (type === "booking") {
    const bookings = await store.bookings.getAll();
    const booking = bookings.find((b) => b.id === id);
    if (!booking) throw new Error("Not found");
    booking.consentSigned = true;
    booking.consentSignedAt = new Date().toISOString();
    await store.bookings.save(bookings);
    return booking;
  }
  const intakes = await store.intakes.getAll();
  const intake = intakes.find((i) => i.id === id);
  if (!intake) throw new Error("Not found");
  intake.consentSigned = true;
  intake.consentSignedAt = new Date().toISOString();
  await store.intakes.save(intakes);
  return intake;
}

export async function updateStatus(
  id: string,
  type: "booking" | "intake",
  status: BookingStatus
) {
  if (type === "booking") {
    const bookings = await store.bookings.getAll();
    const booking = bookings.find((b) => b.id === id);
    if (booking) {
      booking.status = status;
      await store.bookings.save(bookings);
    }
  } else {
    const intakes = await store.intakes.getAll();
    const intake = intakes.find((i) => i.id === id);
    if (intake) {
      intake.status = status;
      await store.intakes.save(intakes);
    }
  }
}
