import { PageHeader } from "@/components/ui/PageHeader";
import { aboutContent, brandName, psychoanalyticIntro, therapist } from "@/lib/pdf-content";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        title={brandName}
        subtitle="A space for introspection, presence, and mental wellbeing."
      />
      <div className="section-padding bg-warm-white">
        <div className="max-w-3xl mx-auto w-full space-y-8 text-charcoal-muted leading-relaxed">
          <p className="text-base sm:text-lg text-charcoal">{aboutContent.intro}</p>
          {aboutContent.body.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}

          <div className="p-6 sm:p-8 rounded-2xl bg-cream/60 border border-border">
            <h2 className="font-display text-xl font-semibold text-charcoal mb-4">
              {therapist.name} — {therapist.title}
            </h2>
            <p className="mb-4">{therapist.bio}</p>
            <p className="mb-4">{therapist.bio2}</p>
            <p>{therapist.bio3}</p>
            <p className="mt-4 text-sm">{therapist.founded}</p>
          </div>

          <section id="psychoanalytic" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-semibold text-charcoal mb-3">
              {psychoanalyticIntro.title}
            </h2>
            <p className="text-sm text-lavender-deep font-medium mb-3">
              {psychoanalyticIntro.subtitle}
            </p>
            <p>{psychoanalyticIntro.description}</p>
          </section>

          <ul className="grid sm:grid-cols-2 gap-4 text-sm">
            <li className="p-4 rounded-xl border border-border bg-warm-white">
              <span className="font-medium text-charcoal">Working days</span>
              <br />
              {aboutContent.workingDays}
            </li>
            <li className="p-4 rounded-xl border border-border bg-warm-white">
              <span className="font-medium text-charcoal">Timings</span>
              <br />
              {aboutContent.workTimings}
            </li>
            <li className="p-4 rounded-xl border border-border bg-warm-white">
              <span className="font-medium text-charcoal">Mode</span>
              <br />
              {aboutContent.mode}
            </li>
            <li className="p-4 rounded-xl border border-border bg-warm-white">
              <span className="font-medium text-charcoal">Session fee</span>
              <br />
              {therapist.sessionFee} · {therapist.sessionDuration}
            </li>
          </ul>

          <div className="flex flex-wrap gap-3 pt-4">
            <Link
              href="/register"
              className="inline-flex min-h-[44px] items-center rounded-full bg-charcoal px-6 text-sm font-medium text-warm-white hover:bg-charcoal/90"
            >
              Register
            </Link>
            <Link
              href="/booking"
              className="inline-flex min-h-[44px] items-center rounded-full border border-charcoal/15 px-6 text-sm font-medium text-charcoal hover:bg-soft-beige"
            >
              Book a Session
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
