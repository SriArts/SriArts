import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { POLICY } from "@/lib/policies";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Shipping Policy",
    description: "SriArts ships free across India. How made-to-order timing, packing, tracking and delivery work.",
    path: "/shipping-policy",
  }),
  robots: POLICY.approved ? undefined : { index: false },
};

export default function ShippingPolicy() {
  return (
    <LegalPage title="Shipping policy">
      <h2>Where we ship</h2>
      <p>We ship to {POLICY.shipsTo}. Shipping is free on every order, and the price you see is the price you pay.</p>

      <h2>Made to order, so timing varies</h2>
      <p>
        Most SriArts pieces are handcrafted after you order. Because each piece is made by hand,
        timing depends on the artwork. After you order, we will email or call you to confirm the
        expected completion and delivery time before we begin.
      </p>

      <h2>Packing and delivery</h2>
      <ul>
        <li>Every piece is packed carefully to travel safely.</li>
        <li>When your order ships, we send you the courier and tracking details.</li>
        <li>Please make sure your address, PIN code and phone number are correct. Delays caused by an incorrect address are not our responsibility.</li>
        <li>Remote locations may take longer. We will tell you if that applies to you.</li>
      </ul>

      <h2>If something is wrong on arrival</h2>
      <p>
        Please check the parcel when it arrives. If your piece is damaged, see our{" "}
        <a href="/refund-policy">refunds and cancellations policy</a> for what to do.
      </p>
    </LegalPage>
  );
}
