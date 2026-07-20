"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { afyanaEpisodes } from "@/lib/data";

export function AfyanaPreview() {
  const episode = afyanaEpisodes[0];

  return (
    <section className="section-padding bg-warm-white">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-lavender/50 via-soft-beige to-sage/40 p-1"
        >
          <div className="rounded-[2.35rem] bg-warm-white p-10 md:p-16 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-soft-beige mb-6">
                <Sparkles className="w-3.5 h-3.5 text-lavender-deep" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-muted">
                  For children & families
                </span>
              </div>
              <h2 className="heading-display text-4xl md:text-5xl mb-4">Afyana</h2>
              <p className="text-charcoal-muted leading-relaxed mb-8 max-w-md">
                Comic-inspired emotional learning — warm stories, guided lessons, and mental wellness
                awareness designed to feel safe and engaging.
              </p>
              <Link
                href="/afyana"
                className="inline-flex items-center gap-2 bg-charcoal text-warm-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-charcoal/90 transition-all"
              >
                Explore Stories
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-[1.5rem] bg-gradient-to-br from-lavender/30 to-soft-blue/40 flex flex-col items-center justify-center p-8 text-center">
                <span className="text-6xl mb-4">🌸</span>
                <p className="section-label mb-2">Episode 1</p>
                <h3 className="heading-display text-2xl mb-2">{episode.title}</h3>
                <p className="text-sm text-charcoal-muted">{episode.subtitle}</p>
                <p className="mt-6 text-[15px] text-charcoal-muted italic max-w-xs leading-relaxed">
                  &ldquo;{episode.panels[0].caption}&rdquo;
                </p>
              </div>
              <div className="absolute -bottom-3 -right-3 w-20 h-20 rounded-2xl bg-sage/60 flex items-center justify-center text-3xl shadow-soft">
                😊
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
