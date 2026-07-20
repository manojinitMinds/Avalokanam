"use client";

import { motion } from "framer-motion";
import { practicePillars } from "@/lib/home-data";

export function About() {
  return (
    <section id="about" className="px-4 sm:px-6 md:px-8 lg:px-12 pt-12 sm:pt-16 md:pt-20 pb-8 md:pb-10 bg-warm-white">
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
          {practicePillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-5 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl bg-cream/60 border border-border shadow-soft"
            >
              <h3 className="text-base sm:text-lg font-semibold text-charcoal mb-2 font-display">
                {pillar.title}
              </h3>
              <p className="text-sm text-charcoal-muted leading-relaxed font-sans">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
