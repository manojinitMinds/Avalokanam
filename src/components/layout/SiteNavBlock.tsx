"use client";

import { usePathname } from "next/navigation";
import { NavBlock } from "@/components/layout/NavBlock";

export function SiteNavBlock() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <NavBlock className="sticky top-[72px] md:top-[80px] z-40" />;
}
