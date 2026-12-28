"use client";

import { useState } from "react";

export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("Copied");
    } catch {
      setState("Could not copy");
    }
    setTimeout(() => setState(""), 2000);
  }
  return <button type="button" className="adm-btn" onClick={copy} aria-live="polite">{state || label}</button>;
}
