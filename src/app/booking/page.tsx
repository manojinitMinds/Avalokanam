"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { BookingCalendar } from "@/components/booking/BookingCalendar";
import { SESSION_TYPES } from "@/lib/calendar";
import { formatDate, formatTime, cn } from "@/lib/utils";
import type { DayAvailability } from "@/lib/types";
import {
  bookingFieldErrors,
  firstFieldError,
  validateBookingPayload,
  type FieldErrors,
} from "@/lib/validation";

function BookingPageContent() {
  const searchParams = useSearchParams();
  const [availability, setAvailability] = useState<DayAvailability[]>([]);
  const [loadingAvailability, setLoadingAvailability] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState<"calendar" | "details" | "success">("calendar");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [form, setForm] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    sessionType: "individual",
    concern: "",
    notes: "",
  });

  useEffect(() => {
    fetch("/api/availability")
      .then((r) => r.json())
      .then((data: DayAvailability[]) => {
        setAvailability(data);
        const dateParam = searchParams.get("date");
        const timeParam = searchParams.get("time");
        if (dateParam && timeParam) {
          const day = data.find((d) => d.date === dateParam);
          const slotOk = day?.slots.find((s) => s.time === timeParam && s.available);
          if (slotOk) {
            setSelectedDate(dateParam);
            setSelectedTime(timeParam);
          }
        }
      })
      .finally(() => setLoadingAvailability(false));
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { ...form, date: selectedDate ?? "", time: selectedTime ?? "" };
    const errors = bookingFieldErrors(payload, selectedDate, selectedTime);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError(firstFieldError(errors));
      return;
    }
    const validationError = validateBookingPayload(payload);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Booking failed");
      setStep("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (step === "success") {
    return (
      <>
        <PageHeader label="Booking" title="Request Received" />
        <div className="section-padding min-h-[50vh] flex items-center justify-center bg-soft-beige/30">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-lg w-full p-6 sm:p-12 rounded-2xl sm:rounded-3xl glass-card-solid mx-4"
          >
            <CheckCircle className="w-14 h-14 sm:w-16 sm:h-16 text-sage-dark mx-auto mb-6" />
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal mb-4">
              Session Request Submitted
            </h1>
            <p className="text-charcoal-muted leading-relaxed mb-2">
              Your request for {formatDate(selectedDate!)} at {formatTime(selectedTime!)} has
              been sent.
            </p>
            <p className="text-charcoal-muted leading-relaxed mb-8">
              Once approved, you&apos;ll receive a consent form, payment link, and dashboard
              credentials via email.
            </p>
            <Button
              onClick={() => {
                setStep("calendar");
                setSelectedDate(null);
                setSelectedTime(null);
              }}
            >
              Book Another Session
            </Button>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        label="Book a Session"
        title="Schedule Your Consultation"
        subtitle="Select an available date and time, then complete your details."
      />
      <div className="section-padding bg-soft-beige/30">
        <div className="max-w-4xl mx-auto w-full">
          <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10">
            {(["calendar", "details"] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                    step === s || (step === "details" && s === "calendar")
                      ? "bg-lavender-deep text-warm-white"
                      : "bg-soft-beige text-charcoal-muted"
                  )}
                >
                  {i + 1}
                </div>
                <span className="text-sm text-charcoal-muted capitalize hidden sm:inline">
                  {s === "calendar" ? "Choose slot" : "Your details"}
                </span>
                {i === 0 && <div className="w-6 sm:w-8 h-px bg-border" />}
              </div>
            ))}
          </div>

          {step === "calendar" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <BookingCalendar
                availability={availability}
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onSelectDate={setSelectedDate}
                onSelectTime={setSelectedTime}
                loading={loadingAvailability}
              />

              <div className="flex justify-end">
                <Button
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep("details")}
                >
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {step === "details" && (
            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="glass-card-solid rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-5"
            >
              <div className="p-4 rounded-xl bg-lavender-light/40 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-charcoal-muted">
                  Selected: <strong className="text-charcoal">{formatDate(selectedDate!)}</strong>{" "}
                  at <strong className="text-charcoal">{formatTime(selectedTime!)}</strong>
                </p>
                <button
                  type="button"
                  className="text-sm text-lavender-deep font-medium hover:underline shrink-0"
                  onClick={() => setStep("calendar")}
                >
                  Change slot
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <Input
                  label="Full Name"
                  required
                  error={fieldErrors.clientName}
                  value={form.clientName}
                  onChange={(e) => {
                    setForm({ ...form, clientName: e.target.value });
                    setFieldErrors((p) => ({ ...p, clientName: undefined }));
                    setError(null);
                  }}
                />
                <Input
                  label="Email"
                  type="email"
                  required
                  error={fieldErrors.clientEmail}
                  value={form.clientEmail}
                  onChange={(e) => {
                    setForm({ ...form, clientEmail: e.target.value });
                    setFieldErrors((p) => ({ ...p, clientEmail: undefined }));
                    setError(null);
                  }}
                />
              </div>
              <Input
                label="Phone Number"
                type="tel"
                required
                error={fieldErrors.clientPhone}
                value={form.clientPhone}
                onChange={(e) => {
                  setForm({ ...form, clientPhone: e.target.value });
                  setFieldErrors((p) => ({ ...p, clientPhone: undefined }));
                  setError(null);
                }}
              />
              <Select
                label="Session Type"
                value={form.sessionType}
                onChange={(e) => setForm({ ...form, sessionType: e.target.value })}
                options={SESSION_TYPES.map((s) => ({ value: s.value, label: s.label }))}
              />
              <Input
                label="Primary Concern"
                value={form.concern}
                onChange={(e) => setForm({ ...form, concern: e.target.value })}
                placeholder="e.g., anxiety, relationship issues..."
              />
              <Textarea
                label="Additional Notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Anything else you'd like us to know..."
              />

              {error && <p className="text-sm text-rose">{error}</p>}

              <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 justify-between pt-4">
                <Button type="button" variant="ghost" onClick={() => setStep("calendar")}>
                  Back
                </Button>
                <Button type="submit" disabled={loading} className="w-full sm:w-auto">
                  {loading ? "Submitting..." : "Request Session"}
                </Button>
              </div>
            </motion.form>
          )}
        </div>
      </div>
    </>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="section-padding pt-32 text-center text-charcoal-muted">Loading calendar…</div>
      }
    >
      <BookingPageContent />
    </Suspense>
  );
}
