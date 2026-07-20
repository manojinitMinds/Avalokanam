"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Mail, Phone, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { therapist } from "@/lib/pdf-content";
import {
  contactFieldErrors,
  firstFieldError,
  validateContactMessage,
  type FieldErrors,
} from "@/lib/validation";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", content: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = contactFieldErrors(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError(firstFieldError(errors) ?? "");
      return;
    }
    const validationError = validateContactMessage(form);
    if (validationError) {
      setError(validationError);
      return;
    }
    setFieldErrors({});

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send message");
      setSent(true);
      setForm({ name: "", email: "", subject: "", content: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="section-padding bg-soft-beige/40">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeading
          label="Let's Connect"
          title="We're Here to Listen"
          subtitle="Send a message to ask session-related questions or share what's on your mind. We respond with care within 24 hours."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-6"
          >
            {[
              { icon: Mail, label: "Email", value: therapist.email },
              { icon: Phone, label: "Phone", value: therapist.phone },
              { icon: MapPin, label: "Location", value: "Kolkata, India (IST)" },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex gap-4 p-5 rounded-2xl bg-warm-white border border-border hover:shadow-soft transition-shadow"
              >
                <div className="w-12 h-12 rounded-2xl bg-soft-beige flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-charcoal-muted" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-charcoal-muted mb-1">
                    {label}
                  </p>
                  <p className="text-[15px] font-medium text-charcoal">{value}</p>
                </div>
              </div>
            ))}
            <p className="text-sm text-charcoal-muted leading-relaxed pt-2">
              Sessions held online via Google Meet. Appointments by request only.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            {sent ? (
              <div className="glass-card-solid rounded-[2rem] p-12 md:p-16 text-center">
                <CheckCircle className="w-14 h-14 text-sage-deep mx-auto mb-6" />
                <h3 className="heading-display text-3xl mb-3">Message Sent</h3>
                <p className="text-charcoal-muted mb-8">
                  Thank you for reaching out. {therapist.name} will respond within 24 hours.
                </p>
                <Button variant="outline" onClick={() => setSent(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card-solid rounded-[2rem] p-8 md:p-12 space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <Input
                    label="Your Name"
                    required
                    error={fieldErrors.name}
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setFieldErrors((p) => ({ ...p, name: undefined }));
                      setError("");
                    }}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    required
                    error={fieldErrors.email}
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setFieldErrors((p) => ({ ...p, email: undefined }));
                      setError("");
                    }}
                  />
                </div>
                <Input
                  label="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Session query, availability, or general question..."
                />
                <Textarea
                  label="Your Message"
                  required
                  rows={5}
                  error={fieldErrors.content}
                  value={form.content}
                  onChange={(e) => {
                    setForm({ ...form, content: e.target.value });
                    setFieldErrors((p) => ({ ...p, content: undefined }));
                    setError("");
                  }}
                  placeholder="Share what's on your mind..."
                />
                {error && <p className="text-sm text-rose">{error}</p>}
                <Button type="submit" disabled={loading} size="lg">
                  <Send className="w-4 h-4" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
