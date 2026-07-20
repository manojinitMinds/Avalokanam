"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, CheckCircle } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { therapist } from "@/lib/pdf-content";
import { formatDate, formatTime } from "@/lib/utils";
import type { Booking, IntakeForm } from "@/lib/types";

interface PaymentFormProps {
  type: "booking" | "intake";
  id: string;
  record: Booking | IntakeForm;
}

export function PaymentForm({ type, id, record }: PaymentFormProps) {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const name = "clientName" in record ? record.clientName : record.name;
  const needsConsent = !record.consentSigned;

  async function handlePay() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/payment/${type}/${id}`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Payment failed");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment failed");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="text-center py-6">
        <CheckCircle className="w-14 h-14 text-sage-dark mx-auto mb-4" />
        <h2 className="font-display text-2xl font-semibold text-charcoal mb-2">
          Payment Successful
        </h2>
        <p className="text-charcoal-muted mb-6">
          Your session is confirmed. Log in to access Reflective Space and Resources.
        </p>
        <ButtonLink href="/dashboard" size="lg" className="justify-center">
          Go to Dashboard
        </ButtonLink>
      </div>
    );
  }

  if (needsConsent) {
    return (
      <div className="text-center py-6 space-y-4">
        <p className="text-charcoal-muted">Please complete consent before payment.</p>
        <ButtonLink href={`/consent/${type}/${id}`} className="justify-center">
          Complete Consent Form
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <CreditCard className="w-10 h-10 text-lavender-deep mx-auto mb-3" />
        <h1 className="font-display text-2xl font-semibold text-charcoal">Session Payment</h1>
        <p className="text-sm text-charcoal-muted mt-1">Dear {name}</p>
      </div>

      <div className="p-5 rounded-xl bg-cream/50 border border-border space-y-2 text-sm">
        {type === "booking" && "date" in record && (
          <>
            <p>
              <span className="text-charcoal-muted">Date: </span>
              <strong>{formatDate(record.date)}</strong>
            </p>
            <p>
              <span className="text-charcoal-muted">Time: </span>
              <strong>{formatTime(record.time)}</strong>
            </p>
          </>
        )}
        <p>
          <span className="text-charcoal-muted">Fee: </span>
          <strong>{therapist.sessionFee}</strong> · {therapist.sessionDuration}
        </p>
        <p className="text-xs text-charcoal-muted pt-2">
          Demo payment — no real charge. Click below to simulate successful payment.
        </p>
      </div>

      {error && <p className="text-sm text-rose">{error}</p>}

      <Button onClick={handlePay} disabled={loading} className="w-full" size="lg">
        {loading ? "Processing..." : "Complete Payment"}
      </Button>

      <p className="text-center text-sm">
        <Link href="/dashboard" className="text-lavender-deep hover:underline">
          Back to dashboard
        </Link>
      </p>
    </div>
  );
}
