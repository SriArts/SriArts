"use client";

import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { DROPPED_TEXT, useCart } from "@/lib/cart";
import { inr } from "@/lib/products";
import { MAX_ADDRESS } from "@/lib/validate";
import { useShop } from "@/lib/shop-context";

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (response: unknown) => void) => void;
}
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana",
  "Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry",
];

export default function CheckoutPage() {
  const { detailed, subtotal, clear, ready, dropped } = useCart();
  const { email } = useShop();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sdkReady, setSdkReady] = useState(false);
  const [sdkFailed, setSdkFailed] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!sdkReady || !window.Razorpay) {
      setError(
        sdkFailed
          ? "The payment window could not load. Please turn off any ad blocker for this site, reload the page and try again."
          : "The payment window is still loading. Please try again in a moment.",
      );
      return;
    }
    const customer = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    setBusy(true);

    try {
      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: detailed.map(({ product, qty }) => ({ slug: product.slug, qty })),
          total: subtotal,
          customer,
        }),
      }).catch(() => {
        throw new Error("We could not reach SriArts. Please check your internet connection and try again.");
      });
      const order = (await res.json().catch(() => ({}))) as {
        orderId?: string; amount?: number; currency?: string; keyId?: string; error?: string;
      };
      if (!res.ok || !order.orderId) throw new Error(order.error ?? "Could not start the payment.");

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "SriArts",
        description: "Handmade heritage art",
        prefill: { name: customer.name, email: customer.email, contact: customer.phone },
        theme: { color: "#b3201f" },
        modal: { ondismiss: () => setBusy(false) },
        handler: async (response: Record<string, string>) => {
          try {
            const v = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            }).catch(() => {
              throw new Error("We could not confirm your payment because the connection was lost.");
            });
            const out = (await v.json().catch(() => ({}))) as { ok?: boolean; error?: string };
            if (!v.ok || !out.ok) throw new Error(out.error ?? "Payment could not be verified.");
            clear();
            router.push(`/order-success?order=${encodeURIComponent(order.orderId!)}`);
          } catch (err) {
            setBusy(false);
            setError(
              (err instanceof Error ? err.message : "Verification failed.") +
                ` If money was deducted, please email ${email} with your payment ID: ` +
                (response.razorpay_payment_id ?? ""),
            );
          }
        },
      });
      rzp.on("payment.failed", () => {
        setBusy(false);
        setError("The payment did not go through. If money was deducted, please contact us before you pay again.");
      });
      rzp.open();
    } catch (err) {
      setBusy(false);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (ready && detailed.length === 0) {
    return (
      <div className="container">
        <header className="page-head"><h1>Checkout</h1></header>
        <div className="panel" style={{ textAlign: "center", marginBottom: 90 }}>
          {dropped ? <p className="msg err">{DROPPED_TEXT}</p> : null}
          <p className="lede" style={{ margin: "0 auto 22px" }}>Your cart is empty.</p>
          <Link href="/gallery" className="btn btn-primary">Browse the gallery →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" onReady={() => setSdkReady(true)} onError={() => setSdkFailed(true)} />
      <header className="page-head">
        <span className="eyebrow">Secure checkout</span>
        <h1>Delivery details</h1>
      </header>
      {dropped ? <p className="msg err" style={{ marginBottom: 24 }}>{DROPPED_TEXT}</p> : null}

      <div className="cart-layout">
        <form className="panel form" onSubmit={onSubmit}>
          <div className="two">
            <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" required minLength={2} maxLength={80} autoComplete="name" /></div>
            <div className="field"><label htmlFor="phone">Mobile number *</label><input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="10-digit number" /></div>
          </div>
          <div className="field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required maxLength={120} autoComplete="email" /></div>
          <div className="field"><label htmlFor="address">Delivery address *</label><input id="address" name="address" required minLength={5} maxLength={MAX_ADDRESS} autoComplete="street-address" placeholder="House / flat, street, area" /></div>
          <div className="two">
            <div className="field"><label htmlFor="city">City *</label><input id="city" name="city" required minLength={2} maxLength={60} autoComplete="address-level2" /></div>
            <div className="field">
              <label htmlFor="state">State *</label>
              <select id="state" name="state" required defaultValue="">
                <option value="" disabled>Select state</option>
                {STATES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="field" style={{ maxWidth: 240 }}><label htmlFor="pincode">PIN code *</label><input id="pincode" name="pincode" required inputMode="numeric" pattern="\d{6}" maxLength={6} autoComplete="postal-code" /></div>
          {error ? <div className="msg err" role="alert">{error}</div> : null}
          <button className="btn btn-red btn-block" disabled={busy || !ready}>
            {busy ? "Opening secure payment…" : `Pay ${inr(subtotal)} securely →`}
          </button>
          <p className="note" style={{ textAlign: "center", marginTop: 0 }}>
            Pay with UPI, cards or netbanking. Payments are processed by Razorpay; SriArts never sees your card details.
          </p>
        </form>

        <aside className="summary">
          <h2>Your order</h2>
          {detailed.map(({ product: p, qty, lineTotal }) => (
            <div className="sum-row" key={p.slug}><span>{p.name} × {qty}</span><span>{inr(lineTotal)}</span></div>
          ))}
          <div className="sum-row"><span>Shipping (India)</span><span style={{ color: "#1f7a33", fontWeight: 600 }}>Free</span></div>
          <div className="sum-row total"><span>Total</span><span>{inr(subtotal)}</span></div>
          <p className="note">Handmade to order. SriArts will confirm delivery timing with you after payment.</p>
        </aside>
      </div>
    </div>
  );
}
