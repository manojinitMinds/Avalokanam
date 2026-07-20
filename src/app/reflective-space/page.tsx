"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PenLine, Bookmark, Heart } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { Reflection } from "@/lib/types";
import { cn } from "@/lib/utils";
import { validateReflectionPayload, type FieldErrors } from "@/lib/validation";

export default function ReflectiveSpacePage() {
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [activeTab, setActiveTab] = useState<"therapists" | "clients">("therapists");
  const [showWrite, setShowWrite] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [form, setForm] = useState({ title: "", content: "", authorName: "" });
  const [loading, setLoading] = useState(false);
  const [writeError, setWriteError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [userRole, setUserRole] = useState<"client" | "therapist">("client");
  const [userName, setUserName] = useState("");
  const [userId, setUserId] = useState("");

  useEffect(() => {
    fetch("/api/reflections")
      .then((r) => r.json())
      .then(setReflections);

    const saved = sessionStorage.getItem("avalokanam_user");
    if (saved) {
      const u = JSON.parse(saved);
      setUserRole(u.role === "therapist" ? "therapist" : "client");
      setUserName(u.name || "");
      setUserId(u.id || "");
      setForm((f) => ({ ...f, authorName: u.name || "" }));
      if (u.role === "therapist") setActiveTab("clients");
    }
  }, []);

  const filtered = reflections.filter((r) =>
    activeTab === "therapists" ? r.authorRole === "therapist" : r.authorRole === "client"
  );

  function toggleSave(id: string) {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      title: form.title,
      content: form.content,
      authorName: form.authorName || userName,
    };
    const validationError = validateReflectionPayload(payload);
    if (validationError) {
      setWriteError(validationError);
      if (!payload.title?.trim()) setFieldErrors((p) => ({ ...p, title: "Required" }));
      if (!payload.authorName?.trim()) setFieldErrors((p) => ({ ...p, authorName: "Required" }));
      if (!payload.content?.trim()) setFieldErrors((p) => ({ ...p, content: "Required" }));
      return;
    }

    setLoading(true);
    setWriteError("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/reflections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          authorRole: userRole,
          authorId: userId,
          authorName: payload.authorName,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to post");
      setReflections([data, ...reflections]);
      setForm({ title: "", content: "", authorName: userName });
      setShowWrite(false);
      setActiveTab(userRole === "therapist" ? "clients" : "therapists");
    } catch (err) {
      setWriteError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        label="Between Sessions"
        title="Reflective Space"
        subtitle="A safe sanctuary for healing letters, emotional notes, and personal reflections."
      />
    <div className="section-padding bg-warm-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex rounded-full bg-soft-beige p-1 border border-border">
            {(["therapists", "clients"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 capitalize",
                  activeTab === tab
                    ? "bg-warm-white text-charcoal shadow-sm"
                    : "text-charcoal-light hover:text-charcoal"
                )}
              >
                {tab === "therapists" ? "From Therapists" : "From Clients"}
              </button>
            ))}
          </div>

          <Button size="sm" variant="secondary" onClick={() => setShowWrite(!showWrite)}>
            <PenLine className="w-4 h-4" />
            Write a Reflection
          </Button>
        </div>

        {showWrite && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 mb-8 space-y-4"
          >
            <Input
              label="Your Name"
              required
              error={fieldErrors.authorName}
              value={form.authorName}
              onChange={(e) => setForm({ ...form, authorName: e.target.value })}
            />
            <Input
              label="Title"
              required
              error={fieldErrors.title}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Give your reflection a title..."
            />
            <Textarea
              label="Your Reflection"
              required
              rows={5}
              error={fieldErrors.content}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Write freely. This is your safe space..."
            />
            {writeError && <p className="text-sm text-rose">{writeError}</p>}
            <div className="flex gap-3">
              <Button type="submit" disabled={loading} size="sm">
                {loading ? "Posting..." : "Share Reflection"}
              </Button>
              <Button type="button" variant="ghost" size="sm" onClick={() => setShowWrite(false)}>
                Cancel
              </Button>
            </div>
          </motion.form>
        )}

        <div className="space-y-6">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-charcoal-light">
              <Heart className="w-10 h-10 mx-auto mb-4 text-lavender/50" />
              <p>No reflections yet. Be the first to share.</p>
            </div>
          ) : (
            filtered.map((reflection, i) => (
              <motion.article
                key={reflection.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative p-8 rounded-2xl bg-warm-white border border-beige/50 hover:shadow-md transition-shadow duration-300"
              >
                <button
                  onClick={() => toggleSave(reflection.id)}
                  className={cn(
                    "absolute top-6 right-6 p-2 rounded-full transition-colors",
                    savedIds.has(reflection.id)
                      ? "text-lavender-dark bg-lavender-light/50"
                      : "text-charcoal-light/40 hover:text-lavender-dark hover:bg-lavender-light/30"
                  )}
                  aria-label="Save reflection"
                >
                  <Bookmark className="w-4 h-4" />
                </button>

                <div className="mb-4">
                  <span
                    className={cn(
                      "text-xs font-medium uppercase tracking-wide px-2 py-1 rounded-full",
                      reflection.authorRole === "therapist"
                        ? "bg-lavender-light text-lavender-dark"
                        : "bg-sage-light text-sage-dark"
                    )}
                  >
                    {reflection.authorRole === "therapist" ? "Therapist Letter" : "Client Reflection"}
                  </span>
                </div>

                <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-2">
                  {reflection.title}
                </h3>
                <p className="text-sm text-charcoal-light mb-4">
                  by {reflection.authorName} ·{" "}
                  {new Date(reflection.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <p className="text-charcoal-light leading-relaxed whitespace-pre-line">
                  {reflection.content}
                </p>
              </motion.article>
            ))
          )}
        </div>
      </div>
    </div>
    </>
  );
}
