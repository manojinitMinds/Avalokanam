"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

const menuItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Book", href: "/#book" },
  { label: "Psychotherapy", href: "/about#psychoanalytic" },
  { label: "Services", href: "/#services" },
  { label: "Reflective Space", href: "/reflective-space" },
  { label: "Resources", href: "/resources" },
  { label: "Avyanna", href: "/avyanna" },
  { label: "Contact", href: "/contact" },
];

const authMenuItems = [
  { label: "Log In", href: "/dashboard" },
  { label: "Register", href: "/register" },
];

const SCROLL_THRESHOLD = 56;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const heroBlend = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,box-shadow] duration-300 ease-out",
        heroBlend
          ? "bg-[#1a1410]/40 backdrop-blur-md border-b border-[#e5d6bd]/20 shadow-none"
          : "bg-white/95 backdrop-blur-xl border-b border-[#ece6f6] shadow-[0_8px_24px_-18px_rgba(43,29,79,0.38)]"
      )}
    >
      <nav className="w-full px-3 sm:px-8 lg:px-12">
        <div className="flex h-14 w-full items-center justify-between gap-2 sm:h-16 sm:gap-3 md:h-[72px]">
          <Link
            href="/"
            className="flex min-h-[44px] min-w-0 shrink items-center"
            onClick={() => setMobileOpen(false)}
          >
            <span
              className={cn(
                "font-[family-name:var(--font-hindi)] truncate text-[1.35rem] font-semibold tracking-tight transition-colors duration-300 sm:text-[1.95rem] md:text-[2.2rem]",
                heroBlend ? "text-[#f8f1e5] drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]" : "text-[#2f1e56]"
              )}
            >
              अवलोकनम्
            </span>
          </Link>

          <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-3">
            <Link
              href="/dashboard"
              className={cn(
                "hidden min-h-[40px] items-center justify-center rounded-full px-3 text-xs font-medium transition-colors duration-300 sm:inline-flex sm:px-5 sm:text-sm",
                heroBlend
                  ? "border border-[#e5d6bd]/45 text-[#f8f1e5] hover:bg-white/10"
                  : "border border-charcoal/15 text-charcoal hover:bg-soft-beige"
              )}
              onClick={() => setMobileOpen(false)}
            >
              Log In
            </Link>
            <Link
              href="/register"
              className={cn(
                "inline-flex min-h-[36px] items-center justify-center rounded-full px-3 text-xs font-medium transition-colors duration-300 sm:min-h-[40px] sm:px-5 sm:text-sm",
                heroBlend
                  ? "bg-[#f9f3e9] text-[#3b2a20] hover:bg-white shadow-sm"
                  : "bg-charcoal text-warm-white hover:bg-charcoal/90"
              )}
              onClick={() => setMobileOpen(false)}
            >
              Register
            </Link>
            <button
              type="button"
              className={cn(
                "flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg transition-colors duration-300",
                heroBlend
                  ? "text-[#f8f1e5] hover:bg-white/10"
                  : "text-[#2f1e56] hover:bg-[#f3ecff]"
              )}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[85dvh] overflow-hidden overflow-y-auto border-t border-border bg-warm-white"
          >
            <div className="container-page py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <ul className="mb-2 flex flex-col gap-0.5 border-b border-border pb-2 sm:hidden">
                {authMenuItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-[42px] w-full items-center rounded-lg px-3 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-soft-beige active:bg-soft-beige/90"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="flex flex-col gap-0.5">
                {menuItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex min-h-[42px] w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-charcoal transition-colors hover:bg-soft-beige active:bg-soft-beige/90"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
