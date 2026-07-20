"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { afyanaEpisodes } from "@/lib/data";
import { cn } from "@/lib/utils";

const moodColors: Record<string, string> = {
  happy: "from-yellow-100 to-orange-100",
  sad: "from-blue-100 to-indigo-100",
  worried: "from-gray-100 to-slate-200",
  calm: "from-green-100 to-teal-100",
  peaceful: "from-lavender-light to-sage-light",
  hopeful: "from-pink-100 to-rose-100",
  caring: "from-rose-light to-pink-100",
  joyful: "from-yellow-100 to-amber-100",
};

const moodEmojis: Record<string, string> = {
  happy: "😊",
  sad: "😢",
  worried: "😟",
  calm: "😌",
  peaceful: "🕊️",
  hopeful: "🌈",
  caring: "💛",
  joyful: "✨",
};

export default function AfyanaPage() {
  const [activeEpisode, setActiveEpisode] = useState(0);
  const [activePanel, setActivePanel] = useState(0);

  const episode = afyanaEpisodes[activeEpisode];

  return (
    <>
      <PageHeader
        label="Emotional Learning"
        title="Afyana"
        subtitle="A warm, story-based journey through emotions — for children and the child in all of us."
      />
    <div className="section-padding bg-soft-beige/30 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap gap-2 mb-8">
          {afyanaEpisodes.map((ep, i) => (
            <button
              key={ep.id}
              onClick={() => { setActiveEpisode(i); setActivePanel(0); }}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeEpisode === i
                  ? "bg-rose text-warm-white shadow-md"
                  : "bg-warm-white/80 text-charcoal-light hover:bg-warm-white border border-beige/50"
              )}
            >
              {ep.title}
            </button>
          ))}
        </div>

        <motion.div
          key={episode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl overflow-hidden"
        >
          <div className="p-6 md:p-8 border-b border-beige/50">
            <div className="flex items-center gap-2 text-rose mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Episode {activeEpisode + 1}</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal">
              {episode.title}
            </h2>
            <p className="text-charcoal-light mt-1">{episode.subtitle}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeEpisode}-${activePanel}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className={cn(
                  "aspect-[16/10] flex flex-col items-center justify-center p-8 md:p-12 bg-gradient-to-br",
                  moodColors[episode.panels[activePanel].mood] || "from-cream to-beige"
                )}
              >
                <span className="text-6xl md:text-8xl mb-6">
                  {moodEmojis[episode.panels[activePanel].mood] || "🌸"}
                </span>
                <p className="font-serif text-xl md:text-2xl text-charcoal text-center leading-relaxed max-w-lg">
                  {episode.panels[activePanel].caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setActivePanel(Math.max(0, activePanel - 1))}
                disabled={activePanel === 0}
                className="flex items-center gap-1 text-sm text-charcoal-light hover:text-charcoal disabled:opacity-30 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <div className="flex gap-1.5">
                {episode.panels.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePanel(i)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      activePanel === i ? "bg-rose w-6" : "bg-beige"
                    )}
                  />
                ))}
              </div>
              <button
                onClick={() => setActivePanel(Math.min(episode.panels.length - 1, activePanel + 1))}
                disabled={activePanel === episode.panels.length - 1}
                className="flex items-center gap-1 text-sm text-charcoal-light hover:text-charcoal disabled:opacity-30 transition-colors"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {activePanel === episode.panels.length - 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-2xl bg-sage-light/40 border border-sage/20"
              >
                <p className="text-sm font-medium text-sage-dark mb-1">Today&apos;s Lesson</p>
                <p className="text-charcoal leading-relaxed">{episode.lesson}</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
    </>
  );
}
