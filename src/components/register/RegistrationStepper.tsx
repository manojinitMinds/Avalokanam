"use client";

import { cn } from "@/lib/utils";
import { REGISTRATION_STEPS } from "@/lib/register-data";

interface RegistrationStepperProps {
  currentStep: number;
}

export function RegistrationStepper({ currentStep }: RegistrationStepperProps) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="-mx-1 flex items-start justify-between gap-1 overflow-x-auto px-1 pb-1 sm:justify-center sm:gap-4 sm:overflow-visible">
        {REGISTRATION_STEPS.map((step, i) => {
          const active = currentStep === step.id;
          const done = currentStep > step.id;

          return (
            <div key={step.id} className="flex min-w-0 flex-1 items-start gap-1 sm:flex-none sm:items-center sm:gap-4">
              <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 sm:min-w-[5.5rem] sm:flex-none">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors sm:h-9 sm:w-9 sm:text-sm",
                    active && "bg-lavender-deep text-warm-white",
                    done && "bg-sage text-charcoal",
                    !active && !done && "bg-soft-beige text-charcoal-muted"
                  )}
                >
                  {step.id}
                </div>
                <span
                  className={cn(
                    "max-w-full text-center text-[9px] leading-tight sm:text-xs",
                    active ? "font-medium text-charcoal" : "text-charcoal-muted"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {i < REGISTRATION_STEPS.length - 1 && (
                <div
                  className={cn(
                    "mt-4 hidden h-px w-6 shrink-0 sm:mb-5 sm:mt-0 sm:block sm:w-10",
                    done ? "bg-sage-deep" : "bg-border"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
