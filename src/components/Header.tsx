"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { SITE } from "@/lib/products";

const LINKS = [
  { href: "/gallery", label: "Gallery" },
  { href: "/collections", label: "Collections" },
  { href: "/heritage", label: "Heritage" },
  { href: "/contact", label: "Contact" },
];

function LogoMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
      <circle cx="17" cy="17" r="16" fill="#ff6b1a" stroke="#4a070b" strokeWidth="2" />
      <circle cx="17" cy="17" r="6" fill="#fff" stroke="#4a070b" strokeWidth="2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line
          key={a}
          x1="17"
          y1="4.5"
          x2="17"
          y2="8"
          stroke="#4a070b"
          strokeWidth="2"
          strokeLinecap="round"
          transform={`rotate(${a} 17 17)`}
        />
      ))}
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="bar">
      <div className="bar-in">
        <Link href="/" className="logo" aria-label="SriArts home">
          <LogoMark />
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
        <div className="sheet">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="/cart">Cart</Link>
          <small>{SITE.email}</small>
        </div>
      ) : null}
    </header>
  );
}
