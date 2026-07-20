"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, Video, FileText, Heart, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { resources as allResources } from "@/lib/data";
import type { Resource } from "@/lib/types";
import { cn } from "@/lib/utils";

const typeIcons = {
  video: Video,
  article: FileText,
  guide: BookOpen,
  "follow-up": Heart,
};

function ResourcesContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [items, setItems] = useState<Resource[]>(allResources);
  const [personalized, setPersonalized] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const saved = sessionStorage.getItem("avalokanam_user");
    const userEmail = email || (saved ? JSON.parse(saved).email : null);
    if (userEmail) {
      fetch(`/api/resources/assigned?email=${encodeURIComponent(userEmail)}`)
        .then((r) => r.json())
        .then((data) => {
          setItems(data);
          setPersonalized(true);
        });
    }
  }, [email]);

  const categories = ["All", ...Array.from(new Set(items.map((r) => r.category)))];
  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((r) => r.category === activeCategory);

  return (
    <>
      <PageHeader
        label="Resources"
        title="Wellness Resource Center"
        subtitle={
          personalized
            ? "Materials selected for your therapeutic journey with therapist guidance."
            : "Worksheets, guides, and follow-up materials for your healing journey."
        }
      />
      <div className="section-padding bg-warm-white">
        <div className="max-w-[1400px] mx-auto">
          {personalized && (
            <p className="text-sm text-sage-dark bg-sage-light/40 border border-sage/30 rounded-xl px-4 py-3 mb-8">
              Showing your personalized resource collection. Log in after payment for full access.
            </p>
          )}

          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  activeCategory === cat
                    ? "bg-charcoal text-warm-white"
                    : "bg-soft-beige text-charcoal-muted border border-border hover:border-charcoal/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((resource, i) => {
              const Icon = typeIcons[resource.type];
              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group p-6 rounded-2xl bg-warm-white border border-border hover:border-lavender/50 hover:shadow-card transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-lavender-light flex items-center justify-center">
                      <Icon className="w-5 h-5 text-lavender-deep" />
                    </div>
                    {resource.recommended && (
                      <span className="flex items-center gap-1 text-xs font-medium text-sage-dark bg-sage-light/50 px-2 py-1 rounded-full">
                        <Sparkles className="w-3 h-3" />
                        For you
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium text-charcoal-muted uppercase tracking-wide">
                    {resource.category} · {resource.type}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-charcoal mt-1 mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-charcoal-muted text-sm leading-relaxed">
                    {resource.description}
                  </p>
                  {resource.duration && (
                    <p className="text-xs text-charcoal-muted/60 mt-3">{resource.duration}</p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default function ResourcesPage() {
  return (
    <Suspense fallback={<div className="section-padding pt-32 text-center">Loading resources…</div>}>
      <ResourcesContent />
    </Suspense>
  );
}
