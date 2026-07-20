"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { navLinks } from "@/lib/pdf-content";
import { cn } from "@/lib/utils";

interface NavBlockProps {
  className?: string;
}

export function NavBlock({ className }: NavBlockProps) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      aria-label="Main navigation"
      className={cn("therapy-desk border-y border-chamoisee/40", className)}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ul className="flex flex-wrap justify-center gap-1 md:gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-block px-3 py-2 md:px-4 md:py-2.5 text-[11px] md:text-[12px] font-medium text-cream/90 hover:text-warm-white hover:bg-chamoisee/30 rounded-lg transition-all"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/dashboard"
              className="inline-block px-3 py-2 md:px-4 md:py-2.5 text-[11px] md:text-[12px] font-medium text-vanilla hover:text-warm-white transition-colors"
            >
              Log in
            </Link>
          </li>
          <li>
            <Link
              href="/intake"
              className="inline-block px-4 py-2 md:py-2.5 text-[11px] md:text-[12px] font-semibold bg-sage/80 text-charcoal rounded-lg hover:bg-sage transition-colors ml-1"
            >
              Client Intake
            </Link>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}
