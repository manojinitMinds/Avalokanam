"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-warm-white">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          label="FAQ"
          title="Common Questions"
          subtitle="Gentle answers to help you feel confident about taking the first step."
        />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border overflow-hidden bg-warm-white hover:shadow-soft transition-shadow duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 md:p-7 text-left"
              >
                <span className="font-medium text-charcoal text-[15px] md:text-base pr-4">
                  {faq.question}
                </span>
                <span
                  className={cn(
                    "shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center transition-all duration-300",
                    openIndex === i && "bg-charcoal border-charcoal rotate-45"
                  )}
                >
                  <Plus
                    className={cn(
                      "w-4 h-4 transition-colors",
                      openIndex === i ? "text-warm-white" : "text-charcoal-muted"
                    )}
                  />
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-6 md:px-7 pb-6 md:pb-7 text-[15px] text-charcoal-muted leading-relaxed -mt-2">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
