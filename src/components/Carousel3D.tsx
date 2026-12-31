"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { inr, type Product } from "@/lib/products";
import { useShop } from "@/lib/shop-context";

const AUTOPLAY_MS = 3400;

// A curved "wall" of artworks (inspired by spatial galleries). Cards sit on the inside of a
// cylinder; the active one faces the visitor and the rest curve away on either side.
// Works with mouse, touch swipe, arrow keys and the on-screen buttons.
export default function Carousel3D({ items }: { items: Product[] }) {
  const { currentPrice } = useShop();
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  /** Set by the pause button. `paused` is only while the mouse or keyboard is on the carousel. */
  const [stopped, setStopped] = useState(false);
  const [reduced, setReduced] = useState(false);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || stopped || reduced || n < 2) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => window.clearInterval(id);
    // `active` restarts the wait after every move, so autoplay never undoes a swipe.
  }, [active, paused, stopped, reduced, n]);

  const offset = (i: number) => {
    let d = (i - active) % n;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const current = items[active];
  const go = (delta: number) => setActive((a) => (a + delta + n) % n);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  }

  return (
    <div
      className="c3d"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
    >
      <div
        className="c3d-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured artworks. Use the arrow keys or swipe to move."
        onPointerDown={(e) => {
          startX.current = e.clientX;
          dragged.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 48) {
            dragged.current = true;
            go(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
        onClickCapture={(e) => {
          // A swipe must not count as a click on the card underneath.
          if (dragged.current) {
            e.preventDefault();
            e.stopPropagation();
            dragged.current = false;
          }
        }}
      >
        <div className="c3d-ring">
          {items.map((p, i) => {
            const d = offset(i);
            const abs = Math.abs(d);
            const style = {
              "--d": d,
              "--abs": abs,
              "--o": abs > 3 ? 0 : abs === 3 ? 0.5 : 1,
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
                draggable={false}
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
                  draggable={false}
                  sizes="(max-width: 720px) 380px, 560px"
                  priority={i < 3}
                />
                <span className="shade" />
                <span className="cap">
                  <b>{p.name}</b>
                  {p.soldOut ? "Sold out" : inr(currentPrice(p))}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="c3d-controls">
        <button type="button" onClick={() => go(-1)} aria-label="Previous artwork">←</button>
        <div className="c3d-now" aria-live={paused || stopped || reduced ? "polite" : "off"}>
          <b key={current.slug}>{current.name}</b>
          <span>{current.soldOut ? "Sold out" : `${inr(currentPrice(current))} · Free shipping across India`}</span>
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next artwork">→</button>
      </div>

      {!reduced ? (
        <div className="c3d-foot">
          <div className="c3d-bar" aria-hidden="true">
            <i key={`${active}-${paused || stopped}`} data-paused={paused || stopped} />
          </div>
          <button type="button" className="c3d-pause" onClick={() => setStopped((s) => !s)} aria-label={stopped ? "Play slideshow" : "Pause slideshow"}>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" style={{ display: "block", margin: "auto" }}>
              <path d={stopped ? "M3 1l11 7-11 7z" : "M3 1h3.5v14H3zM9.5 1H13v14H9.5z"} />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  );
}
