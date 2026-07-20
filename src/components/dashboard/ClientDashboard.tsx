"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LogOut,
  Calendar,
  ClipboardList,
  MessageSquare,
  BookOpen,
  User,
  ExternalLink,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatDate, formatTime, hasPortalAccess, cn } from "@/lib/utils";
import type { User as UserType, Booking, IntakeForm } from "@/lib/types";

interface ClientDashboardProps {
  user: UserType;
  onLogout: () => void;
}

export function ClientDashboard({ user, onLogout }: ClientDashboardProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [intake, setIntake] = useState<IntakeForm | null>(null);
  const [loading, setLoading] = useState(true);

  const portalAccess = hasPortalAccess(user);

  useEffect(() => {
    fetch(`/api/client/portal?email=${encodeURIComponent(user.email)}`)
      .then((r) => r.json())
      .then((data) => {
        setBookings(data.bookings || []);
        setIntake(data.intake || null);
      })
      .finally(() => setLoading(false));
  }, [user.email]);

  const activeBooking = bookings.find((b) =>
    ["approved", "paid", "confirmed"].includes(b.status)
  );
  const pendingBooking = bookings.find((b) => b.status === "pending");

  return (
    <div className="section-padding pt-[calc(5rem+env(safe-area-inset-top))] sm:pt-24 bg-warm-white">
      <div className="max-w-4xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal">
              Welcome, {user.name}
            </h1>
            <p className="text-charcoal-muted text-sm">Your wellness portal</p>
          </div>
          <Button variant="ghost" size="sm" onClick={onLogout}>
            <LogOut className="w-4 h-4" /> Sign Out
          </Button>
        </div>

        {loading ? (
          <p className="text-charcoal-muted text-center py-12">Loading your portal…</p>
        ) : (
          <div className="space-y-6">
            {intake && intake.status === "pending" && (
              <div className="p-5 rounded-2xl bg-yellow-50 border border-yellow-200">
                <p className="font-medium text-charcoal flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Registration under review
                </p>
                <p className="text-sm text-charcoal-muted mt-1">
                  Your intake form is being reviewed. You&apos;ll receive an email when approved.
                </p>
              </div>
            )}

            {intake && intake.status === "approved" && (
              <div className="p-5 rounded-2xl bg-lavender-light/40 border border-lavender/30 space-y-3">
                <p className="font-medium text-charcoal">Intake approved — next steps</p>
                <div className="flex flex-wrap gap-2">
                  {!intake.consentSigned && (
                    <Link
                      href={`/consent/intake/${intake.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-lavender-deep hover:underline"
                    >
                      Complete consent <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {intake.consentSigned && !["confirmed", "paid"].includes(intake.status) && (
                    <Link
                      href={`/payment/intake/${intake.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-lavender-deep hover:underline"
                    >
                      Complete payment <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            )}

            {pendingBooking && (
              <div className="p-5 rounded-2xl bg-yellow-50 border border-yellow-200">
                <p className="font-medium text-charcoal">Booking pending review</p>
                <p className="text-sm text-charcoal-muted">
                  {formatDate(pendingBooking.date)} at {formatTime(pendingBooking.time)}
                </p>
              </div>
            )}

            {activeBooking && activeBooking.status === "approved" && (
              <div className="p-5 rounded-2xl bg-lavender-light/40 border border-lavender/30 space-y-3">
                <p className="font-medium text-charcoal">Session approved</p>
                <p className="text-sm text-charcoal-muted">
                  {formatDate(activeBooking.date)} at {formatTime(activeBooking.time)}
                </p>
                <div className="flex flex-wrap gap-3">
                  {!activeBooking.consentSigned && (
                    <Link href={`/consent/booking/${activeBooking.id}`} className="text-sm font-medium text-lavender-deep hover:underline">
                      Sign consent →
                    </Link>
                  )}
                  {activeBooking.consentSigned && !["confirmed", "paid"].includes(activeBooking.status) && (
                    <Link href={`/payment/booking/${activeBooking.id}`} className="text-sm font-medium text-lavender-deep hover:underline">
                      Complete payment →
                    </Link>
                  )}
                </div>
              </div>
            )}

            {activeBooking?.status === "confirmed" && (
              <div className="p-5 rounded-2xl bg-sage-light/50 border border-sage/30">
                <p className="font-medium text-charcoal">Session confirmed</p>
                <p className="text-sm text-charcoal-muted">
                  {formatDate(activeBooking.date)} at {formatTime(activeBooking.time)} · Google Meet
                </p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  href: "/reflective-space",
                  icon: MessageSquare,
                  title: "Reflective Space",
                  desc: "Letters and reflections",
                  locked: !portalAccess,
                },
                {
                  href: `/resources?email=${encodeURIComponent(user.email)}`,
                  icon: BookOpen,
                  title: "Resources",
                  desc: "Personalized materials",
                  locked: !portalAccess,
                },
                {
                  href: "/booking",
                  icon: Calendar,
                  title: "Book a Session",
                  desc: "Schedule appointments",
                  locked: false,
                },
                {
                  href: "/afyana",
                  icon: User,
                  title: "Afyana",
                  desc: "Mental health stories",
                  locked: !portalAccess,
                },
                {
                  href: "/#contact",
                  icon: ClipboardList,
                  title: "Let's Connect",
                  desc: "Message your therapist",
                  locked: false,
                },
              ].map((item) => (
                <a
                  key={item.title}
                  href={item.locked ? "#" : item.href}
                  onClick={(e) => item.locked && e.preventDefault()}
                  className={cn(
                    "p-6 rounded-2xl border transition-all group",
                    item.locked
                      ? "opacity-50 cursor-not-allowed bg-soft-beige/30 border-border"
                      : "bg-warm-white border-border hover:border-lavender/50 hover:shadow-card"
                  )}
                >
                  <item.icon className="w-8 h-8 text-lavender-deep mb-3" />
                  <h3 className="font-display text-lg font-semibold text-charcoal">{item.title}</h3>
                  <p className="text-charcoal-muted text-sm mt-1">{item.desc}</p>
                  {item.locked && (
                    <p className="text-xs text-charcoal-muted mt-2">Available after payment</p>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
