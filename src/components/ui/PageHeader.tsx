"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ label, title, subtitle }: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-gradient-to-b from-soft-beige/30 to-warm-white pb-10 pt-[calc(4.25rem+env(safe-area-inset-top))] sm:pb-14 sm:pt-24 md:pb-16 md:pt-28">
      <div className="container-page max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl w-full"
        >
          {label && <p className="section-label mb-3 sm:mb-4">{label}</p>}
          <h1 className="heading-display text-2xl sm:text-4xl md:text-5xl mb-4 sm:mb-5 break-words">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm sm:text-base md:text-lg text-charcoal-muted leading-relaxed font-sans">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
