"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/products";

const STAY_KEY = "sriarts-stay";

// Drawn as SVG because Windows does not show flag emoji.
function IndiaFlag() {
  return (
    <svg className="region-icon" viewBox="0 0 30 20" width="27" height="18" aria-hidden="true" focusable="false">
      <path fill="#ff9933" d="M0 0h30v6.67H0z" />
      <path fill="#fff" d="M0 6.67h30v6.66H0z" />
      <path fill="#138808" d="M0 13.33h30V20H0z" />
      <g fill="none" stroke="#000080" strokeWidth=".55">
        <circle cx="15" cy="10" r="2.7" />
        <path
          strokeWidth=".35"
          d="M15 7.3v5.4M12.3 10h5.4M13.09 8.09l3.82 3.82M16.91 8.09l-3.82 3.82M13.97 7.5l2.06 5M16.03 7.5l-2.06 5M12.5 8.97l5 2.06M17.5 8.97l-5 2.06"
        />
      </g>
    </svg>
  );
}

function Globe() {
  return (
    <svg className="region-icon region-globe" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5c2.7 2.6 4 5.8 4 9.5s-1.3 6.9-4 9.5c-2.7-2.6-4-5.8-4-9.5s1.3-6.9 4-9.5z" />
    </svg>
  );
}

/** India / Global menu in the top bar. */
export function RegionMenu() {
  const box = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => {
      if (box.current) box.current.open = false;
    };
    const onClick = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !box.current?.open) return;
      close();
      box.current.querySelector("summary")?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const close = () => {
    if (box.current) box.current.open = false;
  };

  return (
    <details className="region" ref={box}>
      <summary aria-label="Choose your region, currently India">
        <IndiaFlag />
        <svg className="region-arrow" viewBox="0 0 10 6" width="10" height="6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
          <path d="M1 1l4 4 4-4" />
        </svg>
      </summary>
      <div className="region-list">
        <button type="button" aria-current="true" onClick={close}>
          <IndiaFlag />
          <span>India</span>
          <span className="region-tick" aria-hidden="true">✓</span>
        </button>
        <a href={SITE.globalShopUrl} target="_blank" rel="noopener" onClick={close}>
          <Globe />
          <span>Global<small>Opens our Etsy shop</small></span>
        </a>
      </div>
    </details>
  );
}

function stayed() {
  try {
    return sessionStorage.getItem(STAY_KEY) === "1";
  } catch {
    return false;
  }
}

async function isAbroad(): Promise<boolean> {
  try {
    const res = await fetch("/api/country");
    const { country } = (await res.json()) as { country?: string };
    if (country) return country !== "IN";
  } catch {
    // Use the device's time zone instead.
  }
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return Boolean(zone) && zone !== "UTC" && zone !== "Asia/Kolkata" && zone !== "Asia/Calcutta";
}

/** Invites visitors outside India to the Etsy shop, once per visit. Add ?visitor=abroad to any page to test it. */
export function AbroadDialog() {
  const box = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let active = true;
    if (new URLSearchParams(window.location.search).get("visitor") === "abroad") {
      setShow(true);
    } else if (!stayed()) {
      isAbroad().then((abroad) => active && abroad && setShow(true));
    }
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (show && box.current && !box.current.open) box.current.showModal();
  }, [show]);

  const onClose = () => {
    setShow(false);
    try {
      sessionStorage.setItem(STAY_KEY, "1");
    } catch {
      // Storage is off, so the message may show again.
    }
  };

  if (!show) return null;
  return (
    <dialog className="abroad" ref={box} onClose={onClose} aria-labelledby="abroad-title" aria-describedby="abroad-text">
      <Globe />
      <h2 id="abroad-title">Shopping from outside India?</h2>
      <p id="abroad-text">This store delivers within India only. For other countries, please visit our Etsy shop.</p>
      <a className="btn btn-primary btn-block" href={SITE.globalShopUrl}>Go to our Etsy shop →</a>
      <button type="button" className="abroad-stay" onClick={() => box.current?.close()}>Stay on the India store</button>
    </dialog>
  );
}
