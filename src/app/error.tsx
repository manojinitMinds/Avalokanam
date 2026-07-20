"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center section-padding pt-[120px]">
      <div className="text-center max-w-md">
        <p className="section-label mb-4">Something went wrong</p>
        <h1 className="heading-display text-3xl mb-4">We hit a brief snag</h1>
        <p className="text-charcoal-muted mb-8 leading-relaxed">
          This is often fixed by refreshing the page. If it keeps happening, restart the dev server
          with a clean cache.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button onClick={() => reset()}>Try again</Button>
          <ButtonLink href="/" variant="outline">
            Go home
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
