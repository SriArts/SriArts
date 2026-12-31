import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cleanOrderId } from "@/lib/orders";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Track Your Order",
  description: "Enter your order ID to see whether your SriArts order is confirmed, shipped or delivered.",
  path: "/track",
});

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  const id = cleanOrderId(order);
  if (id) redirect(`/track/${id}`);
  return (
    <div className="container">
      <div className="track">
        <h1>Track your order</h1>
        <form className="panel form" action="/track">
          <div className="field">
            <label htmlFor="order">Order ID</label>
            <input id="order" name="order" required defaultValue={typeof order === "string" ? order : ""} placeholder="order_…" autoComplete="off" autoCapitalize="none" spellCheck={false} />
          </div>
          {order ? <div className="msg err" role="alert">That does not look like an order ID. It starts with “order_”.</div> : null}
          <button className="btn btn-red btn-block">Track order →</button>
          <p className="note" style={{ marginTop: 0 }}>Your order ID was shown after you paid, as “Order reference”.</p>
        </form>
      </div>
    </div>
  );
}
