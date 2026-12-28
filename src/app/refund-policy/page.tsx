import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { POLICY } from "@/lib/policies";
import { getShop } from "@/lib/shop-server";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Refunds & Cancellations",
    description: "How to cancel, return or get a refund for a SriArts order, including custom pieces and items damaged in delivery.",
    path: "/refund-policy",
  }),
  robots: POLICY.approved ? undefined : { index: false },
};

export default async function RefundPolicy() {
  const { email } = await getShop();
  return (
    <LegalPage title="Refunds & cancellations">
      <h2>Cancelling an order</h2>
      <p>
        You can cancel for a full refund if you email us within {POLICY.cancelHours} hours of ordering.
      </p>

      <h2>Returns and exchanges</h2>
      <p>
        We accept returns and exchanges within {POLICY.returnDays} days of delivery. Email us first.
        You pay the return shipping. Please send the piece back in its original condition; if it is
        not, you are responsible for any loss in value. Custom orders are covered below.
      </p>

      <h2>Custom orders</h2>
      <p>
        Pieces made to your own design, size or colours are non-refundable once we have started
        work, unless the finished piece is damaged or very different from what we agreed.
      </p>

      <h2>Damaged or wrong item</h2>
      <p>
        If your piece arrives damaged or is not what you ordered, email us within {POLICY.damageReportHours} hours
        of delivery with your order details and clear photos (a short unboxing video helps). We will
        then repair it, replace it or refund you, whichever we agree is best for you.
      </p>

      <h2>Handmade variation</h2>
      <p>
        Every artwork is made by hand, so small differences in colour, texture and detail from the
        photos are natural and are not a defect.
      </p>

      <h2>How refunds are paid</h2>
      <p>
        Approved refunds go back to the original payment method through Razorpay. After we approve a
        refund, it usually reaches your account in {POLICY.refundTime}, depending on your bank.
      </p>

      <h2>How to reach us</h2>
      <p>
        Email <a href={`mailto:${email}`}>{email}</a> with your name, order reference and
        what you need.
      </p>
    </LegalPage>
  );
}
