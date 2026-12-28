import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import {
  STAGES, cleanOrderId, indiaDate, notesOf, refundedAmount, rupees, stageOf, whatsappLink,
  type RazorpayPayment,
} from "@/lib/orders";
import { getOrder } from "@/lib/razorpay";
import AdminBar from "../../AdminBar";
import CopyButton from "./CopyButton";
import ShippingForm from "./ShippingForm";

const METHODS: Record<string, string> = { upi: "UPI", card: "Card", netbanking: "Netbanking", wallet: "Wallet", emi: "EMI" };

function Payment({ p }: { p: RazorpayPayment }) {
  const method = METHODS[p.method ?? ""] ?? p.method ?? "Unknown";
  const via = p.vpa || p.wallet || p.bank;
  const rows: [string, React.ReactNode][] = [
    ["Status", p.status[0].toUpperCase() + p.status.slice(1)],
    ["Amount", rupees(p.amount)],
    ["Method", via ? `${method} (${via})` : method],
    ["Date", indiaDate(p.created_at, true)],
    ["Payment ID", <code key="id">{p.id}</code>],
  ];
  if (p.fee) rows.push(["Razorpay fee", `${rupees(p.fee)} (includes ${rupees(p.tax ?? 0)} tax)`]);
  if (p.amount_refunded) rows.push(["Refunded", rupees(p.amount_refunded)]);
  if (p.error_description) rows.push(["Reason", p.error_description]);
  return (
    <div className="adm-pay">
      <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <a href={`https://dashboard.razorpay.com/app/payments/${encodeURIComponent(p.id)}`} target="_blank" rel="noopener noreferrer">
        {p.status === "captured" ? "Open in Razorpay to refund" : "Open in Razorpay"}
      </a>
    </div>
  );
}

export default async function AdminOrder({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const id = cleanOrderId((await params).id);
  if (!id) notFound();
  let found: Awaited<ReturnType<typeof getOrder>>;
  try {
    found = await getOrder(id);
  } catch (err) {
    console.error("Admin order failed", err);
    return (
      <>
        <AdminBar />
        <p className="msg err">Could not load this order from Razorpay. Please reload in a moment.</p>
      </>
    );
  }
  if (!found) notFound();

  const { order, payments } = found;
  const n = notesOf(order);
  const stage = stageOf(order, payments);
  const refunded = refundedAmount(payments);
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const trackUrl = `${h.get("x-forwarded-proto") ?? "http"}://${host}/track/${order.id}`;
  const news =
    stage === "delivered" ? "has been delivered" : stage === "shipped" ? `has been shipped with ${n.courier}` : "is confirmed";
  const whatsapp = whatsappLink(
    n.phone ?? "",
    `Hello ${n.name ?? ""}, your SriArts order ${news}. You can track it here: ${trackUrl}`,
  );
  const address = [n.name, n.address, `${n.city}, ${n.state} ${n.pincode}`, n.phone].filter(Boolean).join("\n");

  return (
    <>
      <AdminBar />
      <p><Link href="/admin" className="adm-back">← All orders</Link></p>
      <div className="adm-title">
        <h1>{n.name || "Order"}</h1>
        <span className={`adm-tag ${stage}`}>{STAGES[stage]}</span>
      </div>
      <p className="adm-note"><code>{order.id}</code> · {indiaDate(order.created_at, true)}</p>
      {(await searchParams).saved ? <p className="msg ok" role="status">Saved.</p> : null}

      <div className="adm-grid">
        <div>
          <section className="adm-card">
            <h2>Items</h2>
            <p>{n.items}</p>
            <p className="adm-total"><span>Total</span><b>{rupees(order.amount)}</b></p>
          </section>
          <section className="adm-card">
            <h2>Shipping</h2>
            {stage === "unpaid" ? (
              <p>This order has not been paid. Do not ship it.</p>
            ) : stage === "refunded" ? (
              <p>This order has been fully refunded. Do not ship it.</p>
            ) : (
              <>
                {refunded > 0 ? <p className="msg err">{rupees(refunded)} of this order has been refunded.</p> : null}
                {n.shipped_at ? (
                  <p className="adm-note">
                    Shipped {indiaDate(n.shipped_at, true)}
                    {n.delivered_at ? ` · Delivered ${indiaDate(n.delivered_at, true)}` : ""}
                  </p>
                ) : null}
                <ShippingForm
                  orderId={order.id}
                  stage={stage}
                  shipping={{ courier: n.courier ?? "", tracking_no: n.tracking_no ?? "", tracking_url: n.tracking_url ?? "" }}
                />
              </>
            )}
          </section>
          <section className="adm-card">
            <h2>Payment</h2>
            {payments.length ? payments.map((p) => <Payment key={p.id} p={p} />) : <p>No payment attempts yet.</p>}
          </section>
        </div>
        <div>
          <section className="adm-card">
            <h2>Customer</h2>
            <p className="adm-address">{address}</p>
            {n.email ? <p><a href={`mailto:${n.email}`}>{n.email}</a></p> : null}
            <CopyButton text={address} label="Copy address" />
          </section>
          {stage !== "unpaid" ? (
            <section className="adm-card">
              <h2>Tracking link</h2>
              <p><a href={trackUrl} target="_blank" rel="noopener">{trackUrl}</a></p>
              <div className="adm-row">
                <CopyButton text={trackUrl} label="Copy link" />
                {whatsapp ? <a className="adm-btn" href={whatsapp} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a> : null}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </>
  );
}
