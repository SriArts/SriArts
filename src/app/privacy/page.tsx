import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { POLICY } from "@/lib/policies";
import { getShop } from "@/lib/shop-server";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Privacy Policy",
    description: "What personal information SriArts collects when you order or contact us, and how we use it.",
    path: "/privacy",
  }),
  robots: POLICY.approved ? undefined : { index: false },
};

export default async function Privacy() {
  const { email } = await getShop();
  return (
    <LegalPage title="Privacy policy">
      <p>This page explains what personal information {POLICY.businessName} collects and how we use it.</p>

      <h2>What we collect</h2>
      <ul>
        <li><b>When you order:</b> your name, email, mobile number and delivery address.</li>
        <li><b>When you contact us:</b> your name, email, optional phone number and your message.</li>
        <li><b>Your cart:</b> stored only in your own browser, so it is still there when you return.</li>
      </ul>

      <h2>How we use it</h2>
      <p>
        To make and deliver your order, confirm timing with you, answer your enquiries, and keep the
        records we need for accounts and the law. We do not sell your information.
      </p>

      <h2>Who else handles it</h2>
      <ul>
        <li><b>Razorpay</b> processes your payment and stores your order for us: your name, email, mobile number, address, items and courier details. We never see your card details. For UPI, wallet and netbanking payments we can see the UPI ID, wallet or bank used.</li>
        <li><b>Courier partners</b> receive your name, address and phone number to deliver your parcel.</li>
        <li><b>WhatsApp:</b> we may send you order updates on WhatsApp, using your mobile number.</li>
        <li><b>Email and hosting services</b> (Resend for notification emails, Vercel for hosting) process data on our behalf to run the site.</li>
      </ul>

      <h2>Your order tracking page</h2>
      <p>
        Anyone who has your order ID can open its tracking page. It shows the items, the order status and the
        courier details, but never your name, address, phone number or payment details.
      </p>

      <h2>Cookies and tracking</h2>
      <p>
        This site does not use advertising or tracking cookies. The payment window is run by Razorpay and
        follows Razorpay’s own privacy policy. If we add analytics later, we will
        update this page.
      </p>

      <h2>How long we keep it</h2>
      <p>We keep order and enquiry records for as long as needed to serve you and to meet accounting and legal requirements.</p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete the personal information we hold about you by emailing{" "}
        <a href={`mailto:${email}`}>{email}</a>. We will help unless we must keep a record by law.
      </p>
    </LegalPage>
  );
}
