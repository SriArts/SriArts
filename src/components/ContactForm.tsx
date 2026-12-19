"use client";

import { useState, type FormEvent } from "react";

const SUBJECTS = ["Artwork Inquiry", "Custom Order", "Collaboration", "Something Else"];

export default function ContactForm({
  initialSubject,
  piece,
}: {
  initialSubject?: string;
  piece?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      form.reset();
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="panel">
        <div className="msg ok">
          Thank you! Your enquiry is on its way to the SriArts studio. We will reply by email soon.
        </div>
      </div>
    );
  }

  return (
    <form className="panel form" onSubmit={onSubmit} noValidate={false}>
      <div className="two">
        <div className="field">
          <label htmlFor="name">Your name *</label>
          <input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
      </div>
      <div className="two">
        <div className="field">
          <label htmlFor="phone">Phone (optional)</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="subject">What is this about?</label>
          <select
            id="subject"
            name="subject"
            defaultValue={SUBJECTS.includes(initialSubject ?? "") ? initialSubject : SUBJECTS[0]}
          >
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <input type="hidden" name="piece" value={piece ?? ""} />
      <div className="field">
        <label htmlFor="message">Your message *</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={5}
          maxLength={2000}
          placeholder="Tell us about your idea…"
          defaultValue={piece ? `Hello SriArts, I would like to know more about “${piece}”.` : ""}
        />
      </div>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {status === "error" ? <div className="msg err">{error}</div> : null}
      <button className="btn btn-red btn-block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send your inquiry ✈"}
      </button>
      <p className="note" style={{ textAlign: "center", marginTop: 0 }}>
        Your information will only be used to respond to your enquiry.
      </p>
    </form>
  );
}
