import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SITE, getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask about an artwork, plan a custom piece or simply say hello to SriArts.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; piece?: string }>;
}) {
  const { subject, piece } = await searchParams;
  const pieceName = piece ? getProduct(piece)?.name : undefined;

  return (
    <div className="container">
      <header className="page-head">
        <span className="pill"><i /> We’d love to hear from you</span>
        <h1 style={{ marginTop: 18 }}>
          Every beautiful idea <em className="accent">begins with a conversation.</em>
        </h1>
        <p className="lede" style={{ marginTop: 14 }}>
          Whether you’re searching for a meaningful artwork, imagining something custom-made, or
          simply wish to connect, there’s always a place for your story at SriArts.
        </p>
      </header>

      <div className="contact-grid">
        <div>
          <div className="channels">
            <a className="channel" href={`mailto:${SITE.email}`}>
              <span style={{ fontSize: 26 }}>✉</span>
              <div>
                <b>Email</b>
                <span>{SITE.email}</span>
              </div>
            </a>
            <a className="channel" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
              <span style={{ fontSize: 26 }}>◎</span>
              <div>
                <b>Instagram</b>
                <span>@{SITE.instagramHandle}</span>
              </div>
            </a>
          </div>
          <div className="quote">
            <p>Art is not just something we create. It’s something we share.</p>
            <small>The SriArts philosophy</small>
          </div>
        </div>
        <ContactForm initialSubject={subject} piece={pieceName} />
      </div>
    </div>
  );
}
