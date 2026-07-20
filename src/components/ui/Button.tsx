"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-charcoal text-warm-white hover:bg-charcoal/90 shadow-[0_4px_20px_-4px_rgba(44,44,44,0.35)]",
  secondary: "bg-sage text-charcoal hover:bg-sage-deep/90 shadow-soft",
  outline:
    "border border-charcoal/15 bg-transparent text-charcoal hover:bg-soft-beige hover:border-charcoal/25",
  ghost: "text-charcoal-muted hover:text-charcoal hover:bg-soft-beige/80",
  dark: "bg-warm-white text-charcoal hover:bg-warm-white/90",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm font-medium",
  lg: "px-9 py-4 text-base font-medium",
};

export function buttonClassName(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return cn(
    "inline-flex items-center justify-center gap-2.5 rounded-full transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] text-center",
    variants[variant],
    sizes[size],
    className
  );
}

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={buttonClassName(variant, size, className)}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={buttonClassName(variant, size, className)}
    >
      {children}
    </Link>
  );
}
