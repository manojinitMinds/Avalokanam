"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingCalendar } from "@/components/booking/BookingCalendar";
import { ButtonLink, buttonClassName } from "@/components/ui/Button";
import type { DayAvailability } from "@/lib/types";

export function BookSession() {
  const [availability, setAvailability] = useState<DayAvailability[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/availability")
      .then((r) => r.json())
      .then(setAvailability)
      .finally(() => setLoading(false));
  }, []);

  const bookingHref =
    selectedDate && selectedTime
      ? `/booking?date=${selectedDate}&time=${selectedTime}`
      : "/booking";

  return (
    <section id="book" className="section-padding bg-warm-white">
      <div className="max-w-[1200px] mx-auto w-full">
        <SectionHeading
          label="Book a Session"
          title="Choose Your Appointment"
          subtitle="Pick an available date and time. Sessions are held online via Google Meet (IST)."
        />

        <BookingCalendar
          availability={availability}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          onSelectDate={setSelectedDate}
          onSelectTime={setSelectedTime}
          loading={loading}
        />

        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8 sm:mt-10">
          {selectedDate && selectedTime ? (
            <ButtonLink href={bookingHref} size="lg" className="w-full sm:w-auto justify-center">
              Continue to Book
              <ArrowRight className="w-4 h-4 shrink-0" />
            </ButtonLink>
          ) : (
            <span
              className={buttonClassName(
                "primary",
                "lg",
                "w-full sm:w-auto justify-center opacity-50 cursor-not-allowed"
              )}
              aria-disabled
            >
              Select date & time to continue
            </span>
          )}
          <ButtonLink
            href="/booking"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto justify-center"
          >
            Open booking form
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
