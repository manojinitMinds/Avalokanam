"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  centered = true,
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        centered && "text-center",
        "mb-10 sm:mb-14 md:mb-20 max-w-3xl w-full",
        centered && "mx-auto",
        className
      )}
    >
      {label && (
        <p className={cn("section-label mb-3 sm:mb-4", dark && "text-warm-white/70")}>{label}</p>
      )}
      <h2
        className={cn(
          "heading-display text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.2] px-1",
          dark ? "text-warm-white" : "text-charcoal"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 sm:mt-5 text-sm sm:text-base md:text-lg leading-relaxed px-1 font-sans",
            dark ? "text-warm-white/75" : "text-charcoal-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
