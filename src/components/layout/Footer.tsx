import Link from "next/link";

const navigateLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Log In" },
  { href: "/register", label: "Register" },
];

const practiceInfo = [
  "Sessions held online via Google Meet",
  "Kolkata, India (IST)",
  "Appointments by request only",
];

export function Footer() {
  return (
    <div className="bg-warm-white px-4 sm:px-6 md:px-8 lg:px-12 pb-[max(2rem,env(safe-area-inset-bottom))] md:pb-16 pt-4 md:pt-6">
      <footer className="max-w-[1200px] mx-auto w-full rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] bg-charcoal text-warm-white shadow-card overflow-hidden">
        <div className="px-5 sm:px-8 md:px-10 py-10 sm:py-12 md:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10">
            <div className="sm:col-span-2 md:col-span-1">
              <p className="font-display text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">
                Avalokanam
              </p>
              <p className="text-sm sm:text-[15px] text-warm-white/70 leading-relaxed max-w-sm">
                A safe, confidential space for self-reflection, growth, and therapeutic
                connection.
              </p>
            </div>

            <div>
              <h3 className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-warm-white/40 mb-4 sm:mb-5">
                Navigate
              </h3>
              <ul className="space-y-2.5">
                {navigateLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center min-h-[44px] sm:min-h-0 text-[15px] text-warm-white/70 hover:text-warm-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-warm-white/40 mb-4 sm:mb-5">
                Practice
              </h3>
              <ul className="space-y-2.5">
                {practiceInfo.map((line) => (
                  <li key={line} className="text-sm sm:text-[15px] text-warm-white/70 leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-warm-white/10 pt-6 sm:pt-8">
            <p className="text-xs sm:text-sm text-warm-white/45 text-center md:text-left leading-relaxed">
              © {new Date().getFullYear()} Avalokanam. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
