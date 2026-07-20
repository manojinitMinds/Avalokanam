"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { ClockStyleCalendar } from "@/components/home/ClockStyleCalendar";
import { HeroBackground } from "@/components/home/HeroBackground";
import { HeroClock } from "@/components/home/HeroClock";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] min-h-[100dvh] w-full max-w-[100vw] overflow-hidden">
      <HeroBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1410]/45 via-[#15110e]/28 to-[#120d10]/55" />

      <div className="relative z-10 flex min-h-[100svh] min-h-[100dvh] flex-col pb-14 sm:pb-20">
        {/* Clear fixed navbar */}
        <div
          className="h-[calc(3.5rem+env(safe-area-inset-top))] shrink-0 sm:h-16 md:h-[4.5rem]"
          aria-hidden
        />

        {/* Calendar + clock: desktop only — match navbar left/right padding */}
        <div className="pointer-events-none absolute inset-x-0 top-[calc(5.2rem+env(safe-area-inset-top))] z-20 hidden items-start justify-between px-8 lg:flex lg:px-12">
          <div className="pointer-events-auto shrink-0">
            <ClockStyleCalendar />
          </div>
          <div className="pointer-events-auto mt-3 shrink-0">
            <HeroClock />
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[780px] flex-1 flex-col items-center justify-center px-5 text-center sm:px-7">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-display text-[1.75rem] font-semibold leading-[1.18] text-[#f8f1e5] sm:text-[2.4rem] lg:text-[2.6rem]"
          >
            Find Calm, Clarity, and Emotional Balance
          </motion.h1>
          <p className="mx-auto mt-4 max-w-[620px] text-[0.95rem] leading-relaxed text-[#ece0ca] sm:mt-6 sm:text-[1.15rem] lg:text-[1.2rem]">
            Begin your therapy journey in a warm, professional, and confidential space designed to
            support your wellbeing.
          </p>

          <ButtonLink
            href="/booking"
            size="lg"
            className="mt-7 rounded-full !bg-[#f9f3e9] px-10 py-3.5 text-base !text-[#3b2a20] shadow-[0_12px_28px_-18px_rgba(26,16,43,0.55)] hover:!bg-white sm:mt-10 sm:px-14 sm:py-4 sm:text-lg"
          >
            Book a Session
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
