"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { RegistrationStepper } from "@/components/register/RegistrationStepper";
import { Input, Textarea, Select, RadioGroup } from "@/components/ui/Input";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SESSION_TYPES } from "@/lib/calendar";
import { brandName, intakeIntro } from "@/lib/pdf-content";
import { cn } from "@/lib/utils";
import {
  CONSENT_ITEMS,
  CONTACT_MODE_OPTIONS,
  EDUCATION_OPTIONS,
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
  initialRegistrationForm,
  type RegistrationFormState,
} from "@/lib/register-data";
import {
  firstFieldError,
  registrationFieldErrors,
  validateRegistrationStep,
  type FieldErrors,
} from "@/lib/validation";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<RegistrationFormState>(initialRegistrationForm);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);

  function updateField<K extends keyof RegistrationFormState>(
    key: K,
    value: RegistrationFormState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError(null);
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  }

  function goNext() {
    const errors = registrationFieldErrors(step, form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError(firstFieldError(errors));
      return;
    }
    setFieldErrors({});
    setError(null);
    setStep((s) => Math.min(4, s + 1));
  }

  function goBack() {
    setError(null);
    setFieldErrors({});
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit() {
    const errors = registrationFieldErrors(3, form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setError(firstFieldError(errors));
      return;
    }
    if (validateRegistrationStep(3, form)) {
      setError(validateRegistrationStep(3, form));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      setStep(4);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-soft-beige/30 pt-[calc(3.5rem+env(safe-area-inset-top))] sm:pt-20">
      <div className="section-padding pb-16">
        <div className="max-w-2xl mx-auto w-full">
          <div className="text-center mb-6 sm:mb-8">
            <p className="font-[family-name:var(--font-hindi)] text-xl sm:text-2xl font-semibold text-charcoal mb-2">
              {brandName}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-charcoal mb-2">
              Client Registration
            </h1>
            <p className="text-sm sm:text-base text-charcoal-muted">
              Please provide your details to begin your registration.
            </p>
          </div>

          <RegistrationStepper currentStep={step} />

          <div className="glass-card-solid rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 md:p-10">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="basic"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="font-display text-xl font-semibold text-charcoal mb-1">
                      Basic Information
                    </h2>
                    <p className="text-sm text-charcoal-muted">
                      Please provide your details to begin your registration.
                    </p>
                  </div>

                  <Input
                    label="Full Name *"
                    required
                    error={fieldErrors.name}
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />

                  <Input
                    label="Email Address *"
                    type="email"
                    required
                    error={fieldErrors.email}
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="yasashree@avalokanam.com"
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Password *"
                      type="password"
                      required
                      minLength={8}
                      error={fieldErrors.password}
                      value={form.password}
                      onChange={(e) => updateField("password", e.target.value)}
                    />
                    <Input
                      label="Confirm Password *"
                      type="password"
                      required
                      error={fieldErrors.confirmPassword}
                      value={form.confirmPassword}
                      onChange={(e) => updateField("confirmPassword", e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-charcoal-muted -mt-2">Minimum 8 characters</p>

                  <Input
                    label="Date of Birth *"
                    type="date"
                    required
                    error={fieldErrors.dateOfBirth}
                    value={form.dateOfBirth}
                    onChange={(e) => updateField("dateOfBirth", e.target.value)}
                  />

                  <RadioGroup
                    label="Gender"
                    name="gender"
                    required
                    error={fieldErrors.gender}
                    value={form.gender}
                    onChange={(v) => updateField("gender", v)}
                    options={GENDER_OPTIONS}
                  />

                  <Select
                    label="Marital Status *"
                    required
                    error={fieldErrors.maritalStatus}
                    value={form.maritalStatus}
                    onChange={(e) => updateField("maritalStatus", e.target.value)}
                    options={MARITAL_STATUS_OPTIONS}
                  />

                  <Input
                    label="Place of Residence *"
                    required
                    error={fieldErrors.placeOfResidence}
                    value={form.placeOfResidence}
                    onChange={(e) => updateField("placeOfResidence", e.target.value)}
                  />

                  <Select
                    label="Education *"
                    required
                    error={fieldErrors.education}
                    value={form.education}
                    onChange={(e) => updateField("education", e.target.value)}
                    options={EDUCATION_OPTIONS}
                  />

                  <Input
                    label="Employment Status *"
                    required
                    error={fieldErrors.employmentStatus}
                    value={form.employmentStatus}
                    onChange={(e) => updateField("employmentStatus", e.target.value)}
                    placeholder="e.g., Employed, Student, Freelancer"
                  />

                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Mobile Number *"
                      type="tel"
                      required
                      error={fieldErrors.phone}
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                    />
                    <Input
                      label="Alternate Contact"
                      type="tel"
                      value={form.alternateContact}
                      onChange={(e) => updateField("alternateContact", e.target.value)}
                    />
                  </div>

                  <RadioGroup
                    label="Preferred Contact Mode"
                    name="contactMode"
                    required
                    error={fieldErrors.preferredContactMode}
                    value={form.preferredContactMode}
                    onChange={(v) => updateField("preferredContactMode", v)}
                    options={CONTACT_MODE_OPTIONS}
                  />

                  <Input
                    label="How did you find us?"
                    value={form.referralSource}
                    onChange={(e) => updateField("referralSource", e.target.value)}
                    placeholder="e.g., friend, social media, search..."
                  />
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="intake"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="font-display text-xl font-semibold text-charcoal mb-3">
                      Intake Form
                    </h2>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {intakeIntro.slice(0, 320)}…
                    </p>
                  </div>

                  <Textarea
                    label="What brings you to therapy? *"
                    required
                    rows={5}
                    error={fieldErrors.concern}
                    value={form.concern}
                    onChange={(e) => updateField("concern", e.target.value)}
                    placeholder="Share as much or as little as you're comfortable with..."
                  />

                  <Select
                    label="Preferred Session Type"
                    value={form.sessionType}
                    onChange={(e) => updateField("sessionType", e.target.value)}
                    options={SESSION_TYPES.map((s) => ({ value: s.value, label: s.label }))}
                  />

                  <Input
                    label="Preferred Timing *"
                    required
                    error={fieldErrors.preferredTiming}
                    value={form.preferredTiming}
                    onChange={(e) => updateField("preferredTiming", e.target.value)}
                    placeholder="e.g., weekday mornings, Saturday afternoons..."
                  />

                  <Textarea
                    label="Additional Notes"
                    rows={3}
                    value={form.additionalNotes}
                    onChange={(e) => updateField("additionalNotes", e.target.value)}
                    placeholder="Anything else you'd like us to know..."
                  />
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="consent"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="font-display text-xl font-semibold text-charcoal mb-2">
                      Informed Consent
                    </h2>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      Please read and accept the following before completing your registration.
                    </p>
                  </div>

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

                  <label
                    className={cn(
                      "flex items-start gap-3 p-4 rounded-xl border bg-cream/40 cursor-pointer",
                      fieldErrors.consentAccepted ? "border-rose" : "border-border"
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={form.consentAccepted}
                      onChange={(e) => updateField("consentAccepted", e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-border text-lavender-deep focus:ring-lavender/50"
                    />
                    <span className="text-sm text-charcoal leading-relaxed">
                      I have read and agree to the informed consent terms above. I understand my
                      information is kept strictly confidential.
                    </span>
                  </label>
                  {fieldErrors.consentAccepted && (
                    <p className="text-sm text-rose">{fieldErrors.consentAccepted}</p>
                  )}
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4 sm:py-6"
                >
                  <CheckCircle className="w-14 h-14 sm:w-16 sm:h-16 text-sage-dark mx-auto mb-6" />
                  <h2 className="font-display text-2xl font-semibold text-charcoal mb-3">
                    Registration Complete
                  </h2>
                  <p className="text-charcoal-muted leading-relaxed mb-2">
                    Thank you, {form.name.split(" ")[0] || "friend"}. Your registration has been
                    submitted successfully.
                  </p>
                  <p className="text-charcoal-muted leading-relaxed mb-8">
                    Your therapist will review your registration. Once approved, you&apos;ll receive
                    consent and payment links by email, then full access to Reflective Space and
                    Resources after payment.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <ButtonLink href="/dashboard" size="lg" className="justify-center">
                      Go to Log In
                    </ButtonLink>
                    <ButtonLink href="/booking" variant="outline" size="lg" className="justify-center">
                      Book a Session
                    </ButtonLink>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {error && step < 4 && (
              <p className="mt-5 text-sm text-rose">{error}</p>
            )}

            {step < 4 && (
              <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 mt-8 pt-6 border-t border-border">
                {step > 1 ? (
                  <Button type="button" variant="ghost" onClick={goBack}>
                    Back
                  </Button>
                ) : (
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center min-h-[44px] text-sm text-charcoal-muted hover:text-charcoal"
                  >
                    Cancel
                  </Link>
                )}

                {step < 3 ? (
                  <Button type="button" onClick={goNext} className="w-full sm:w-auto">
                    Continue
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full sm:w-auto"
                  >
                    {loading ? "Submitting..." : "Complete Registration"}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
