import { SESSION_TYPES } from "@/lib/calendar";
import type { RegistrationFormState } from "@/lib/register-data";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SESSION_TYPE_VALUES = new Set<string>(SESSION_TYPES.map((s) => s.value));

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function validateRegistrationStep(
  step: number,
  form: RegistrationFormState
): string | null {
  if (step === 1) {
    if (!form.name.trim()) return "Full name is required.";
    if (!form.email.trim()) return "Email address is required.";
    if (!isValidEmail(form.email)) return "Please enter a valid email address.";
    if (form.password.length < 8) return "Password must be at least 8 characters.";
    if (form.password !== form.confirmPassword) return "Passwords do not match.";
    if (!form.dateOfBirth) return "Date of birth is required.";
    if (!form.gender) return "Please select your gender.";
    if (!form.maritalStatus) return "Please select marital status.";
    if (!form.placeOfResidence.trim()) return "Place of residence is required.";
    if (!form.education) return "Please select your education.";
    if (!form.employmentStatus.trim()) return "Employment status is required.";
    if (!form.phone.trim()) return "Mobile number is required.";
    if (!form.preferredContactMode) return "Please select preferred contact mode.";
  }

  if (step === 2) {
    if (!form.concern.trim()) return "Please share what brings you to therapy.";
    if (!form.preferredTiming.trim()) return "Preferred timing is required.";
  }

  if (step === 3 && !form.consentAccepted) {
    return "Please accept the consent to continue.";
  }

  return null;
}

/** Full registration payload check (API + final submit). */
export function validateRegistrationPayload(body: Record<string, unknown>): string | null {
  const form = body as RegistrationFormState;
  const step1 = validateRegistrationStep(1, form);
  if (step1) return step1;
  const step2 = validateRegistrationStep(2, form);
  if (step2) return step2;
  const step3 = validateRegistrationStep(3, form);
  if (step3) return step3;
  return null;
}

export interface BookingPayload {
  clientName?: string;
  clientEmail?: string;
  clientPhone?: string;
  date?: string;
  time?: string;
  sessionType?: string;
  concern?: string;
  notes?: string;
}

export function validateBookingPayload(body: BookingPayload): string | null {
  if (!body.clientName?.trim()) return "Full name is required.";
  if (!body.clientEmail?.trim()) return "Email is required.";
  if (!isValidEmail(body.clientEmail)) return "Please enter a valid email address.";
  if (!body.clientPhone?.trim()) return "Phone number is required.";
  if (!body.date?.trim()) return "Please select a date.";
  if (!body.time?.trim()) return "Please select a time.";
  if (!body.sessionType || !SESSION_TYPE_VALUES.has(body.sessionType)) {
    return "Please select a valid session type.";
  }
  return null;
}

export function validateLoginPayload(body: { email?: string; password?: string }): string | null {
  if (!body.email?.trim()) return "Email is required.";
  if (!isValidEmail(body.email)) return "Please enter a valid email address.";
  if (!body.password) return "Password is required.";
  return null;
}

export function validateContactMessage(body: {
  name?: string;
  email?: string;
  subject?: string;
  content?: string;
}): string | null {
  if (!body.name?.trim()) return "Name is required.";
  if (!body.email?.trim()) return "Email is required.";
  if (!isValidEmail(body.email)) return "Please enter a valid email address.";
  if (!body.content?.trim()) return "Message is required.";
  return null;
}

export type FieldErrors = Partial<Record<string, string>>;

export function registrationFieldErrors(
  step: number,
  form: RegistrationFormState
): FieldErrors {
  const e: FieldErrors = {};
  if (step === 1) {
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!isValidEmail(form.email)) e.email = "Enter a valid email.";
    if (form.password.length < 8) e.password = "At least 8 characters.";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords must match.";
    if (!form.dateOfBirth) e.dateOfBirth = "Required.";
    if (!form.gender) e.gender = "Please select gender.";
    if (!form.maritalStatus) e.maritalStatus = "Please select marital status.";
    if (!form.placeOfResidence.trim()) e.placeOfResidence = "Required.";
    if (!form.education) e.education = "Please select education.";
    if (!form.employmentStatus.trim()) e.employmentStatus = "Required.";
    if (!form.phone.trim()) e.phone = "Mobile number is required.";
    if (!form.preferredContactMode) e.preferredContactMode = "Please select contact mode.";
  }
  if (step === 2) {
    if (!form.concern.trim()) e.concern = "Please share what brings you to therapy.";
    if (!form.preferredTiming.trim()) e.preferredTiming = "Preferred timing is required.";
  }
  if (step === 3 && !form.consentAccepted) e.consentAccepted = "Consent is required.";
  return e;
}

export function bookingFieldErrors(
  form: BookingPayload,
  date: string | null,
  time: string | null
): FieldErrors {
  const e: FieldErrors = {};
  if (!form.clientName?.trim()) e.clientName = "Full name is required.";
  if (!form.clientEmail?.trim()) e.clientEmail = "Email is required.";
  else if (form.clientEmail && !isValidEmail(form.clientEmail))
    e.clientEmail = "Enter a valid email.";
  if (!form.clientPhone?.trim()) e.clientPhone = "Phone is required.";
  if (!date) e.date = "Select a date.";
  if (!time) e.time = "Select a time.";
  if (form.sessionType && !SESSION_TYPE_VALUES.has(form.sessionType))
    e.sessionType = "Invalid session type.";
  return e;
}

export function loginFieldErrors(body: { email?: string; password?: string }): FieldErrors {
  const e: FieldErrors = {};
  if (!body.email?.trim()) e.email = "Email is required.";
  else if (!isValidEmail(body.email)) e.email = "Enter a valid email.";
  if (!body.password) e.password = "Password is required.";
  return e;
}

export function contactFieldErrors(body: {
  name?: string;
  email?: string;
  content?: string;
}): FieldErrors {
  const e: FieldErrors = {};
  if (!body.name?.trim()) e.name = "Name is required.";
  if (!body.email?.trim()) e.email = "Email is required.";
  else if (body.email && !isValidEmail(body.email)) e.email = "Enter a valid email.";
  if (!body.content?.trim()) e.content = "Message is required.";
  return e;
}

export function validateReflectionPayload(body: {
  title?: string;
  content?: string;
  authorName?: string;
}): string | null {
  if (!body.title?.trim()) return "Title is required.";
  if (!body.content?.trim()) return "Please write your reflection.";
  if (!body.authorName?.trim()) return "Your name is required.";
  if (body.content.trim().length < 20) return "Please write at least a few sentences.";
  return null;
}

export function firstFieldError(errors: FieldErrors): string | null {
  const msg = Object.values(errors).find(Boolean);
  return msg ?? null;
}

export async function parseJsonBody<T extends Record<string, unknown>>(
  request: Request
): Promise<{ data: T } | { error: string }> {
  try {
    const data = (await request.json()) as T;
    if (!data || typeof data !== "object") {
      return { error: "Invalid request body." };
    }
    return { data };
  } catch {
    return { error: "Invalid JSON in request body." };
  }
}
