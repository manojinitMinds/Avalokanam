"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ClipboardList } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { homeServices } from "@/lib/home-data";

export function Services() {
  return (
    <section id="services" className="section-padding bg-warm-white">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeading
          label="Services"
          title="Therapeutic Care Tailored to You"
          subtitle="Thoughtfully designed support for individuals, couples, families, and emotional wellness."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-16">
          {homeServices.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
              >
                <Link
                  href={service.href}
                  className="group block h-full p-8 rounded-[1.75rem] bg-soft-beige/30 border border-border hover:bg-warm-white hover:shadow-card hover:border-charcoal/10 hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="w-12 h-12 rounded-2xl bg-warm-white border border-border flex items-center justify-center mb-6 group-hover:bg-lavender/30 group-hover:border-lavender/20 transition-colors">
                    <Icon className="w-5 h-5 text-charcoal/70" strokeWidth={1.5} />
                  </div>
                  <h3 className="heading-display text-xl mb-3">{service.title}</h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-charcoal-muted group-hover:text-charcoal transition-colors">
                    Learn more
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-stretch justify-between gap-6 rounded-[1.5rem] bg-charcoal p-6 text-warm-white sm:rounded-[2rem] sm:p-10 md:flex-row md:items-center md:gap-8 md:p-14"
        >
          <div className="flex max-w-xl items-start gap-4 sm:gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-warm-white/10 sm:h-14 sm:w-14">
              <ClipboardList className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <h3 className="heading-display mb-2 text-xl sm:text-2xl md:text-3xl">
                Client Intake Form
              </h3>
              <p className="text-sm leading-relaxed text-warm-white/70 sm:text-[15px]">
                Prefer to share your story first? Complete the multi-step Client Intake Form and
                your therapist will personally review your submission.
              </p>
            </div>
          </div>
          <Link href="/register" className="w-full shrink-0 md:w-auto">
            <Button variant="dark" size="lg" className="w-full justify-center md:w-auto">
              Complete Intake Form
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
