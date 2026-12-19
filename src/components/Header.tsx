"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";

const LINKS = [
  { href: "/gallery", label: "Gallery" },
  { href: "/collections", label: "Collections" },
  { href: "/heritage", label: "Heritage" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <div className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <b>SriArts</b>
          <small>Handmade Heritage</small>
        </Link>

        <div className={`nav-links${open ? " open" : ""}`}>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname.startsWith(l.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <Link href="/cart" className="cart-btn" onClick={() => setOpen(false)}>
            Cart
            {ready && count > 0 ? <span className="dot">{count}</span> : null}
          </Link>
          <button
            className="menu-btn"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>
    </div>
  );
}
