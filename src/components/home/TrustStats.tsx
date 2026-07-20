"use client";

import { motion } from "framer-motion";
import { heroStats } from "@/lib/home-data";

export function TrustStats() {
  return (
    <section className="relative z-10 bg-warm-white px-4 sm:px-6 md:px-8 lg:px-12 -mt-6 sm:-mt-8 md:-mt-10 pt-10 sm:pt-14 md:pt-16 pb-12 sm:pb-16 md:pb-20">
      <div className="max-w-[1200px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5"
        >
          {heroStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="glass-card-solid rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-7 text-center shadow-card min-h-[120px] sm:min-h-0 flex flex-col items-center justify-center"
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-lavender-deep mb-2 sm:mb-3 shrink-0" />
                <p className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-charcoal mb-0.5 sm:mb-1 leading-none">
                  {stat.value}
                </p>
                <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.15em] text-charcoal-muted font-sans leading-tight px-1">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
