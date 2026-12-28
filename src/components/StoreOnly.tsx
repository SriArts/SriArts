"use client";

import { usePathname } from "next/navigation";

/** Hides the shop's header, footer and pop-ups on the admin pages. */
export default function StoreOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children;
}
