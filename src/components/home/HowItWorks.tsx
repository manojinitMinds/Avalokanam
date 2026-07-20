"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonClassName } from "@/components/ui/Button";
import { howItWorks, betweenSessionFeatures } from "@/lib/home-data";

export function HowItWorks() {
  return (
    <section className="section-padding bg-soft-beige/50 pt-8 md:pt-12">
      <div className="max-w-[1200px] mx-auto w-full">
        <SectionHeading
          label="The Process"
          title="How It Works"
          subtitle="Your journey with us is simple, supportive, and entirely at your pace."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-10 sm:mb-12 md:mb-16">
          {howItWorks.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="group p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[1.75rem] bg-warm-white border border-border hover:shadow-card transition-all duration-500"
            >
              <span className="font-display text-4xl sm:text-5xl font-semibold text-charcoal/10 group-hover:text-lavender-deep/40 transition-colors">
                {item.step}
              </span>
              <h3 className="heading-display text-lg sm:text-xl md:text-2xl mt-3 sm:mt-4 mb-2 sm:mb-3">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-charcoal-muted leading-relaxed font-sans">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card-solid rounded-2xl sm:rounded-[2rem] p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 sm:gap-8"
        >
          <ul className="space-y-3 sm:space-y-4 flex-1 font-sans w-full">
            {betweenSessionFeatures.map((feature, i) => (
              <li key={feature} className="flex items-start sm:items-center gap-3 sm:gap-4 text-sm sm:text-[15px] text-charcoal">
                <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-sage/50 text-xs font-semibold shrink-0 mt-0.5 sm:mt-0">
                  {i + 1}
                </span>
                <span className="flex-1 leading-snug">{feature}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/booking"
            className={buttonClassName("primary", "md", "w-full lg:w-auto shrink-0 justify-center")}
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
