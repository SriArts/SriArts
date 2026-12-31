import { NextResponse } from "next/server";
import { getShop } from "@/lib/shop-server";
import { escapeHtml, sendMail } from "@/lib/mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUBJECTS = ["Artwork Enquiry", "Custom Order", "Collaboration", "Something Else"];

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const phone = clean(body.phone, 20);
  const subject = SUBJECTS.includes(clean(body.subject, 40)) ? clean(body.subject, 40) : SUBJECTS[0];
  const piece = clean(body.piece, 80);
  const message = clean(body.message, 2000);

  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (message.length < 5)
    return NextResponse.json({ error: "Please tell us a little about your idea." }, { status: 400 });

  const { sent } = await sendMail({
    subject: `${subject} – ${name}`,
    replyTo: email,
    html: `<h2>${escapeHtml(subject)}</h2>
<p><b>From:</b> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;${phone ? `<br><b>Phone:</b> ${escapeHtml(phone)}` : ""}${piece ? `<br><b>About:</b> ${escapeHtml(piece)}` : ""}</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
  });

  if (!sent) {
    return NextResponse.json(
      { error: `Your message could not be sent just now. Please email ${(await getShop()).email} directly.` },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
