"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { currentPrice, inr, type Product } from "@/lib/products";

// A curved "wall" of artworks (inspired by spatial galleries). Cards sit on the inside of a
// cylinder; the active one faces the visitor and the rest curve away on either side.
export default function Carousel3D({ items }: { items: Product[] }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reduced || n < 2) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % n), 3400);
    return () => window.clearInterval(id);
  }, [paused, reduced, n]);

  const offset = (i: number) => {
    let d = (i - active) % n;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const current = items[active];
  const go = (delta: number) => setActive((a) => (a + delta + n) % n);

  return (
    <div
      className="c3d"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="c3d-stage" role="group" aria-roledescription="carousel" aria-label="Featured artworks">
        <div className="c3d-ring">
          {items.map((p, i) => {
            const d = offset(i);
            const abs = Math.abs(d);
            const style = {
              "--d": d,
              "--abs": abs,
              "--o": abs > 3 ? 0 : 1,
              zIndex: 10 - abs,
              pointerEvents: abs > 3 ? "none" : "auto",
            } as CSSProperties;
            return (
              <Link
                key={p.slug}
                href={`/product/${p.slug}`}
                className="c3d-card wm"
                style={style}
                aria-label={p.name}
                tabIndex={abs > 3 ? -1 : 0}
                onClick={(e) => {
                  if (d !== 0) {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  quality={90}
                  sizes="(max-width: 720px) 380px, 560px"
                  priority={i < 3}
                />
                <span className="shade" />
                <span className="cap">
                  <b>{p.name}</b>
                  {inr(currentPrice(p))}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="c3d-controls">
        <button type="button" onClick={() => go(-1)} aria-label="Previous artwork">←</button>
        <div className="c3d-now" aria-live="polite">
          <b>{current.name}</b>
          <span>{inr(currentPrice(current))} · Free shipping across India</span>
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next artwork">→</button>
      </div>
    </div>
  );
}
