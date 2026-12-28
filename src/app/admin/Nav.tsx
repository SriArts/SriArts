"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { ICONS } from "./icons";

/** Shows that a page is loading, inside the link that was pressed. Orders come from Razorpay and can take a second. */
export function Pending() {
  return <i className="adm-pending" data-on={useLinkStatus().pending} aria-hidden="true" />;
}

/** The status tabs scroll sideways on phones, so bring the chosen one into view. */
export function Tabs({ active, children }: { active: string; children: ReactNode }) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current;
    const tab = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && tab) el.scrollLeft = tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2;
  }, [active]);
  return <nav ref={box} className="adm-tabs" aria-label="Order status">{children}</nav>;
}

export default function Nav() {
  const path = usePathname();
  const settings = path.startsWith("/admin/settings");
  return (
    <>
      <Link href="/admin" aria-current={settings ? undefined : "page"}>{ICONS.orders}<span>Orders</span><Pending /></Link>
      <Link href="/admin/settings" aria-current={settings ? "page" : undefined}>{ICONS.settings}<span>Settings</span><Pending /></Link>
    </>
  );
}
