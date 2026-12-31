"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { useShop } from "@/lib/shop-context";

const LINKS = [
  { href: "/gallery", label: "Gallery" },
  { href: "/collections", label: "Collections" },
  { href: "/heritage", label: "Heritage" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const { email } = useShop();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="bar">
      <div className="bar-in">
        <Link href="/" className="logo" aria-label="SriArts home" onClick={() => setOpen(false)}>
          <Image src="/images/logo-mark.png" alt="" width={52} height={29} />
          <b>SriArts</b>
        </Link>

        <nav className="bar-links" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="bar-right">
          <Link href="/cart" className="cartbox" aria-label={`Cart, ${ready ? count : 0} items`}>
            Cart <span key={ready ? count : 0}>{ready ? count : 0}</span>
          </Link>
          <button className="burger" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <div className="sheet" onClick={() => setOpen(false)}>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="/cart">Cart</Link>
          <small>{email}</small>
        </div>
      ) : null}
    </header>
  );
}
