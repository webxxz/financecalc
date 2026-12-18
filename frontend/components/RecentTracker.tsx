"use client";

import { useEffect } from "react";

import { usePathname } from "@/i18n/navigation";
import { rememberCalculatorSlug } from "@/lib/recent-calculators";

export default function RecentTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const segments = (pathname ?? "").split("/").filter(Boolean);
    const index = segments.lastIndexOf("calculators");
    if (index === -1 || index !== segments.length - 2) return;
    rememberCalculatorSlug(segments[index + 1]);
  }, [pathname]);

  return null;
}
