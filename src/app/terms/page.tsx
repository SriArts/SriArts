import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { POLICY } from "@/lib/policies";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Terms & Conditions",
    description: "The terms that apply when you buy handmade art from the SriArts website.",
    path: "/terms",
  }),
  robots: POLICY.approved ? undefined : { index: false },
};

export default function Terms() {
  return (
    <LegalPage title="Terms & conditions">
      <p>
        By using this website and placing an order with {POLICY.businessName}, you agree to these terms.
      </p>

      <h2>Orders and prices</h2>
      <ul>
        <li>All prices are in Indian rupees (INR) and include free shipping within India.</li>
        <li>We may correct a pricing or description error and will contact you before proceeding if that happens.</li>
        <li>An order is confirmed once your payment succeeds. We may decline or cancel an order and refund you in full if we cannot make or deliver it.</li>
      </ul>

      <h2>Handmade products</h2>
      <p>
        Our artworks are handmade to order. Photos show the design, and each finished piece can differ
        slightly. Delivery times are estimates that we confirm with you after you order.
      </p>

      <h2>Payments</h2>
      <p>
        Payments are processed by Razorpay using UPI, cards or netbanking. We never see or store your
        card details.
      </p>

      <h2>Cancellations, refunds and shipping</h2>
      <p>
        These are covered in our <a href="/refund-policy">refunds and cancellations policy</a> and{" "}
        <a href="/shipping-policy">shipping policy</a>, which form part of these terms.
      </p>

      <h2>Our artwork and content</h2>
      <p>
        The photographs, designs and text on this site belong to {POLICY.businessName}. Please do not copy,
        resell or reuse them without written permission.
      </p>

      <h2>Limits of liability</h2>
      <p>
        We take care to describe and deliver every piece well. To the extent the law allows, our
        responsibility for any order is limited to the amount you paid for it.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India.</p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. The version on this page applies to orders placed after the update date.</p>
    </LegalPage>
  );
}
