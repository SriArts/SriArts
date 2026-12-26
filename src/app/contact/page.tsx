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
        <div id="custom">
          <h2>Custom orders</h2>
          <ol>
            <li>Tell us the size, colours, idea and the date you need it by. Email reference photos to us.</li>
            <li>We reply with a design idea and a price estimate.</li>
            <li>Once you approve, we confirm the payment terms and making time.</li>
            <li>We make your piece and send it to you anywhere in India.</li>
          </ol>
        </div>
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
