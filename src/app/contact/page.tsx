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
    <div className="contact">
      <section className="contact-l">
        <h1>
          Say <em>hello.</em>
        </h1>
        <p className="lede">
          Searching for a meaningful artwork, imagining something custom-made, or simply wishing
          to connect? There is always a place for your story at SriArts.
        </p>
        <div>
          <a className="big-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a className="big-link" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
            @{SITE.instagramHandle} ↗
          </a>
        </div>
      </section>
      <section className="contact-r">
        <h2>Send an enquiry</h2>
        <ContactForm initialSubject={subject} piece={pieceName} />
      </section>
    </div>
  );
}
