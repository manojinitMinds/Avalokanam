"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CONSENT_ITEMS } from "@/lib/register-data";
import { brandName } from "@/lib/pdf-content";

interface ConsentFormProps {
  type: "booking" | "intake";
  id: string;
  clientName: string;
}

export function ConsentForm({ type, id, clientName }: ConsentFormProps) {
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!accepted) {
      setError("Please accept the consent terms.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/consent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit consent");
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="text-center py-6">
        <CheckCircle className="w-14 h-14 text-sage-dark mx-auto mb-4" />
        <h2 className="font-display text-2xl font-semibold text-charcoal mb-2">
          Consent Recorded
        </h2>
        <p className="text-charcoal-muted mb-6">
          Thank you, {clientName}. You may now complete payment to confirm your session.
        </p>
        <ButtonLink href={`/payment/${type}/${id}`} size="lg" className="justify-center">
          Continue to Payment
        </ButtonLink>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <p className="font-[family-name:var(--font-hindi)] text-lg text-center text-charcoal mb-2">
        {brandName}
      </p>
      <h1 className="font-display text-2xl font-semibold text-charcoal text-center">
        Informed Consent
      </h1>
      <p className="text-sm text-charcoal-muted text-center">
        Dear {clientName}, please review and accept before your session.
      </p>

      <ul className="space-y-3">
        {CONSENT_ITEMS.map((item) => (
          <li
            key={item}
            className="text-sm text-charcoal-muted leading-relaxed pl-4 border-l-2 border-lavender/40"
          >
            {item}
          </li>
        ))}
      </ul>

      <label className="flex items-start gap-3 p-4 rounded-xl border border-border cursor-pointer">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="mt-1 h-4 w-4"
        />
        <span className="text-sm text-charcoal leading-relaxed">
          I have read and agree to the informed consent terms for therapy at II अवलोकनम् II.
        </span>
      </label>

      {error && <p className="text-sm text-rose">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Submitting..." : "Sign Consent"}
      </Button>

      <p className="text-center text-sm">
        <Link href="/dashboard" className="text-lavender-deep hover:underline">
          Back to dashboard
        </Link>
      </p>
    </form>
  );
}
