import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import {
  STAGES, cleanOrderId, indiaDate, itemsOf, notesOf, refundedAmount, rupees, stageOf, whatsappLink,
  type RazorpayPayment,
} from "@/lib/orders";
import { getOrder } from "@/lib/razorpay";
import Artwork from "../../Artwork";
import Shell from "../../Shell";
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
      <Shell>
        <Link href="/admin" className="adm-back">All orders</Link>
        <p className="msg err">Could not load this order from Razorpay. Please reload in a moment.</p>
      </Shell>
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

  const items = itemsOf(n.items);
  const paidAt = payments.find((p) => p.status === "captured")?.created_at ?? order.created_at;
  const steps = [
    { label: "Paid", date: indiaDate(paidAt), done: true },
    { label: "Shipped", date: n.shipped_at ? indiaDate(n.shipped_at) : "", done: Boolean(n.shipped_at) },
    { label: "Delivered", date: n.delivered_at ? indiaDate(n.delivered_at) : "", done: Boolean(n.delivered_at) },
  ];

  return (
    <Shell>
      <Link href="/admin" className="adm-back">All orders</Link>
      <header className="adm-head">
        <div>
          <h1>{n.name || "Order"}</h1>
          <p>Ordered {indiaDate(order.created_at, true)}</p>
        </div>
        <span className={`adm-tag ${stage}`}>{STAGES[stage]}</span>
      </header>
      {(await searchParams).saved ? <p className="msg ok" role="status">Saved.</p> : null}

      {stage !== "unpaid" && stage !== "refunded" ? (
        <ol className="adm-progress">
          {steps.map((s) => (
            <li key={s.label} data-done={s.done}>
              <b>{s.label}</b>
              <span>{s.date || "Not yet"}</span>
            </li>
          ))}
        </ol>
      ) : null}

      <div className="adm-order">
        <div>
        <section className="adm-card items">
          <h2>Artworks</h2>
          <ul>
            {items.map((x, i) => (
              <li key={i}>
                <Artwork name={x.name} size={240} />
                <b>{x.name}</b>
                <span>Quantity {x.qty}</span>
              </li>
            ))}
          </ul>
          <p className="adm-total"><span>Total</span><b>{rupees(order.amount)}</b></p>
        </section>

        <section className="adm-card shipping">
          <h2>Shipping</h2>
          {stage === "unpaid" ? (
            <p>This order has not been paid. Do not ship it.</p>
          ) : stage === "refunded" ? (
            <p>This order has been fully refunded. Do not ship it.</p>
          ) : (
            <>
              {refunded > 0 ? <p className="msg err">{rupees(refunded)} of this order has been refunded.</p> : null}
              <ShippingForm
                orderId={order.id}
                stage={stage}
                shipping={{ courier: n.courier ?? "", tracking_no: n.tracking_no ?? "", tracking_url: n.tracking_url ?? "" }}
              />
            </>
          )}
        </section>
        </div>
        <div>
        <section className="adm-card customer">
          <h2>Deliver to</h2>
          <p className="adm-address">{address}</p>
          {n.email ? <p><a href={`mailto:${n.email}`}>{n.email}</a></p> : null}
          <div className="adm-row">
            <CopyButton text={address} label="Copy address" />
            {n.phone ? <a className="adm-btn" href={`tel:${n.phone}`}>Call</a> : null}
          </div>
        </section>

        {stage !== "unpaid" ? (
          <section className="adm-card tracking">
            <h2>Tracking page</h2>
            <p>Send this to the customer so they can follow their order.</p>
            <div className="adm-row">
              {whatsapp ? <a className="adm-btn" href={whatsapp} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a> : null}
              <CopyButton text={trackUrl} label="Copy link" />
              <a className="adm-btn" href={trackUrl} target="_blank" rel="noopener">Open</a>
            </div>
          </section>
        ) : null}

        <section className="adm-card payment">
          <h2>Payment</h2>
          {payments.length ? payments.map((p) => <Payment key={p.id} p={p} />) : <p>No payment attempts yet.</p>}
          <p className="adm-note">Order ID <code>{order.id}</code></p>
        </section>
        </div>
      </div>
    </Shell>
  );
}
