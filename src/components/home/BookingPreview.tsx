"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const slots = ["09:00 AM", "10:00 AM", "02:00 PM", "03:00 PM"];

export function BookingPreview() {
  return (
    <section className="section-padding bg-soft-beige/40">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <SectionHeading
            label="Book a Session"
            title="Schedule at Your Convenience"
            subtitle="Browse available slots, choose your session type, and request a consultation — all in a calm, guided experience."
            centered={false}
            className="mb-0 lg:mb-0"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card-solid rounded-[2rem] p-8 md:p-10"
          >
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-charcoal-muted" />
                <span className="font-medium text-charcoal">Select a date</span>
              </div>
              <span className="text-xs text-charcoal-muted uppercase tracking-wider">This week</span>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-8">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
                <button
                  key={day}
                  type="button"
                  className={`py-3 rounded-xl text-center text-sm transition-all ${
                    i === 2
                      ? "bg-charcoal text-warm-white font-medium"
                      : "bg-soft-beige/80 text-charcoal-muted hover:bg-soft-beige"
                  }`}
                >
                  <span className="block text-[10px] uppercase opacity-70">{day}</span>
                  <span className="block font-medium mt-0.5">{10 + i}</span>
                </button>
              ))}
            </div>

            <p className="text-xs uppercase tracking-wider text-charcoal-muted mb-4 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" />
              Available times
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {slots.map((slot, i) => (
                <button
                  key={slot}
                  type="button"
                  className={`py-3 px-4 rounded-xl text-sm font-medium border transition-all ${
                    i === 1
                      ? "border-charcoal bg-charcoal text-warm-white"
                      : "border-border bg-warm-white text-charcoal-muted hover:border-charcoal/20"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>

            <ul className="space-y-2 mb-8">
              {["Individual · 50 min", "Secure Google Meet", "Therapist approval required"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-charcoal-muted">
                    <Check className="w-4 h-4 text-sage-deep shrink-0" />
                    {item}
                  </li>
                )
              )}
            </ul>

            <Link href="/booking" className="block">
              <Button className="w-full" size="lg">
                Open Booking Calendar
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
