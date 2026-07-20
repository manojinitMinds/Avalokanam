export type SessionType = "individual" | "couples" | "family" | "online" | "in-person";
export type BookingStatus = "pending" | "approved" | "rejected" | "paid" | "confirmed" | "completed";
export type UserRole = "client" | "therapist";

export type AccountStatus = "pending" | "active";

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  createdAt: string;
  accountStatus?: AccountStatus;
  resourceIds?: string[];
}

export interface Booking {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  date: string;
  time: string;
  sessionType: SessionType;
  concern?: string;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
  paymentLink?: string;
  therapistNotes?: string;
  consentSigned?: boolean;
  consentSignedAt?: string;
}

export interface IntakeForm {
  id: string;
  name: string;
  email: string;
  phone: string;
  concern: string;
  sessionType: SessionType;
  preferredTiming: string;
  additionalNotes?: string;
  status: BookingStatus;
  createdAt: string;
  dateOfBirth?: string;
  gender?: string;
  maritalStatus?: string;
  placeOfResidence?: string;
  education?: string;
  employmentStatus?: string;
  alternateContact?: string;
  preferredContactMode?: string;
  referralSource?: string;
  consentAccepted?: boolean;
  consentDate?: string;
  paymentLink?: string;
  consentSigned?: boolean;
  consentSignedAt?: string;
}

export interface Message {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  content: string;
  createdAt: string;
  read: boolean;
}

export interface Reflection {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  title: string;
  content: string;
  createdAt: string;
  saved?: boolean;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: "video" | "article" | "guide" | "follow-up";
  category: string;
  duration?: string;
  recommended?: boolean;
}

export interface AfyanaEpisode {
  id: string;
  title: string;
  subtitle: string;
  lesson: string;
  panels: { caption: string; mood: string }[];
}

export interface EmailNotification {
  id: string;
  to: string;
  subject: string;
  body: string;
  type: "consent" | "payment" | "confirmation" | "credentials" | "onboarding" | "rejection";
  sentAt: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface DayAvailability {
  date: string;
  slots: TimeSlot[];
}
