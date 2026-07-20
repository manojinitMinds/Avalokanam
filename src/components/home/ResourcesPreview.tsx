"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Video, FileText, Heart } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resources } from "@/lib/data";
import { cn } from "@/lib/utils";

const typeIcons = {
  video: Video,
  article: FileText,
  guide: BookOpen,
  "follow-up": Heart,
};

const categories = ["All", ...Array.from(new Set(resources.map((r) => r.category)))];

export function ResourcesPreview() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? resources.slice(0, 6) : resources.filter((r) => r.category === active).slice(0, 6);

  return (
    <section className="section-padding bg-soft-beige/30">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <SectionHeading
            label="Resources"
            title="Wellness Resource Center"
            subtitle="Articles, guided exercises, videos, and therapist-recommended content for your journey."
            centered={false}
            className="mb-0 max-w-2xl"
          />
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-sm font-semibold shrink-0"
          >
            View all resources
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300",
                active === cat
                  ? "bg-charcoal text-warm-white"
                  : "bg-warm-white text-charcoal-muted border border-border hover:border-charcoal/20"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((resource, i) => {
            const Icon = typeIcons[resource.type];
            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group p-7 rounded-[1.5rem] bg-warm-white border border-border hover:shadow-card transition-all duration-400"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-soft-beige flex items-center justify-center">
                    <Icon className="w-4 h-4 text-charcoal/60" />
                  </div>
                  {resource.recommended && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-sage-deep">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-[10px] uppercase tracking-wider text-charcoal-muted mb-2">
                  {resource.category}
                </p>
                <h3 className="font-medium text-charcoal mb-2 leading-snug group-hover:underline decoration-charcoal/20">
                  {resource.title}
                </h3>
                <p className="text-sm text-charcoal-muted line-clamp-2">{resource.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
