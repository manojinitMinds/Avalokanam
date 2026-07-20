import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center section-padding pt-[calc(5rem+env(safe-area-inset-top))]">
      <div className="text-center max-w-md w-full px-4">
        <p className="section-label mb-4">404</p>
        <h1 className="heading-display text-3xl sm:text-4xl mb-4">Page not found</h1>
        <p className="text-charcoal-muted mb-8 leading-relaxed">
          That link doesn&apos;t exist. You can return home or book a session below.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg" className="w-full sm:w-auto justify-center">
            Go home
          </ButtonLink>
          <ButtonLink href="/booking" variant="outline" size="lg" className="w-full sm:w-auto justify-center">
            Book a session
          </ButtonLink>
          <Link
            href="/register"
            className="text-sm text-charcoal-muted hover:text-charcoal underline underline-offset-4 py-2"
          >
            Register instead
          </Link>
        </div>
      </div>
    </div>
  );
}
