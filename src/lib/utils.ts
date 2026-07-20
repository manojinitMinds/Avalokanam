import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatTime(time: string) {
  const [hours, minutes] = time.split(":");
  const h = parseInt(hours, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${minutes} ${ampm}`;
}

export function generatePassword(length = 10) {
  const chars = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

const APP_BASE = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export function getAppBaseUrl() {
  if (typeof window !== "undefined") return window.location.origin;
  return APP_BASE;
}

export function consentUrl(type: "booking" | "intake", id: string) {
  return `${APP_BASE}/consent/${type}/${id}`;
}

export function paymentUrl(type: "booking" | "intake", id: string) {
  return `${APP_BASE}/payment/${type}/${id}`;
}

export function generatePaymentLink(type: "booking" | "intake", id: string) {
  return paymentUrl(type, id);
}

export function hasPortalAccess(user: {
  role: string;
  accountStatus?: string;
}): boolean {
  if (user.role === "therapist") return true;
  return user.accountStatus === "active";
}
