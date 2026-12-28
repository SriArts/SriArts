import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { getShop } from "@/lib/shop-server";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Custom Orders & Contact",
  description:
    "Order custom handmade Indian art in your own size and colours, or ask about a piece. Email SriArts or send an enquiry online.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; piece?: string }>;
}) {
  const { subject, piece } = await searchParams;
  const { email, instagram, getProduct } = await getShop();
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
          <a className="big-link" href={`mailto:${email}`}>{email}</a>
          <a className="big-link" href={instagram.url} target="_blank" rel="noopener noreferrer">
            @{instagram.handle} ↗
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
