"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonClassName } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="px-4 sm:px-6 md:px-8 lg:px-12 pb-8 sm:pb-10 md:pb-12 pt-10 sm:pt-12 md:pt-16 bg-warm-white">
      <div className="max-w-[1200px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] bg-[#6b705c] shadow-card"
        >
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/5" />
            <div className="absolute top-1/2 -left-32 w-96 h-96 rounded-full bg-white/5" />
          </div>

          <div className="relative px-5 sm:px-8 md:px-10 py-10 sm:py-14 md:py-20 text-center">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4 sm:mb-5 px-1">
              Ready to Take the First Step?
            </h2>
            <p className="text-white/85 text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 max-w-xl mx-auto font-sans px-1">
              Registration takes just a few minutes. Your information is strictly confidential
              and protected.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
              <Link
                href="/register"
                className={buttonClassName("dark", "lg", "w-full sm:w-auto shadow-soft justify-center")}
              >
                Create Your Account
              </Link>
              <Link
                href="/dashboard"
                className={buttonClassName(
                  "outline",
                  "lg",
                  "w-full sm:w-auto justify-center !border-2 !border-white !text-white hover:!bg-white/10 hover:!border-white"
                )}
              >
                Already Registered? Log In
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
