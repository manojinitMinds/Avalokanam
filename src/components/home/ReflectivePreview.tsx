"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PenLine, Bookmark, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const letters = [
  {
    type: "Therapist Letter",
    title: "On Holding Space",
    excerpt:
      "Healing is not linear. Some days you'll feel like you're moving forward, and other days you'll feel still. Both are part of the journey...",
    author: "Dr. Sarah Mitchell",
  },
  {
    type: "Healing Note",
    title: "A Letter on Self-Compassion",
    excerpt:
      "Dear friend, you would never speak to someone you love the way you sometimes speak to yourself. Today, I invite you to try something different...",
    author: "Dr. Sarah Mitchell",
  },
];

export function ReflectivePreview() {
  return (
    <section className="section-padding bg-warm-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <SectionHeading
            label="Reflective Space"
            title="Your Digital Journal Between Sessions"
            subtitle="Therapist letters, client reflections, saved thoughts, and healing notes — in a soft, diary-inspired space."
            centered={false}
            className="mb-0 text-left max-w-2xl"
          />
          <Link
            href="/reflective-space"
            className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal hover:gap-3 transition-all shrink-0"
          >
            Enter Reflective Space
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-5"
          >
            {letters.map((letter, i) => (
              <div
                key={letter.title}
                className={`p-8 md:p-10 rounded-[1.75rem] border border-border ${
                  i === 0 ? "bg-soft-beige/50" : "bg-warm-white shadow-soft"
                }`}
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal-muted">
                  {letter.type}
                </span>
                <h3 className="heading-display text-2xl mt-3 mb-4">{letter.title}</h3>
                <p className="text-[15px] text-charcoal-muted leading-relaxed line-clamp-3 italic">
                  {letter.excerpt}
                </p>
                <p className="text-sm text-charcoal-light mt-6">— {letter.author}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="flex-1 rounded-[1.75rem] bg-gradient-to-br from-lavender/40 to-soft-blue/30 p-8 md:p-10 border border-border">
              <PenLine className="w-8 h-8 text-charcoal/40 mb-6" />
              <h3 className="heading-display text-2xl mb-3">Write Your Reflection</h3>
              <p className="text-sm text-charcoal-muted leading-relaxed mb-8">
                A safe space to journal your thoughts between sessions. Only you and your therapist
                can access your reflections.
              </p>
              <div className="h-24 rounded-xl bg-warm-white/60 border border-dashed border-charcoal/15 flex items-center justify-center text-sm text-charcoal-muted">
                Start writing when you&apos;re ready...
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Bookmark, label: "Saved Thoughts" },
                { icon: PenLine, label: "Client Reflections" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="p-5 rounded-2xl glass-card flex items-center gap-3"
                >
                  <Icon className="w-4 h-4 text-charcoal-muted" />
                  <span className="text-sm font-medium text-charcoal">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
