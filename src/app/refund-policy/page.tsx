import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { POLICY } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Refunds & Cancellations",
  robots: POLICY.approved ? undefined : { index: false },
};

export default function RefundPolicy() {
  return (
    <LegalPage title="Refunds & cancellations">
      <h2>Cancelling an order</h2>
      <p>
        Most pieces are made to order. You can cancel for a full refund within {POLICY.cancelHours} hours
        of ordering, as long as we have not started crafting your piece. Email us as soon as
        possible. Once crafting has begun, the order cannot be cancelled, because the piece is being
        made specially for you.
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
        Email <a href={`mailto:${POLICY.email}`}>{POLICY.email}</a> with your name, order reference and
        what you need.
      </p>
    </LegalPage>
  );
}
