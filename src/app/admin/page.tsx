import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { STAGES, indiaDate, notesOf, rupees, stageOf, type Stage } from "@/lib/orders";
import { listOrders } from "@/lib/razorpay";
import AdminBar from "./AdminBar";

type Tab = Stage | "all";
const TABS: [Tab, string][] = [...(Object.entries(STAGES) as [Stage, string][]), ["all", "All"]];

export default async function AdminOrders({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; q?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const q = String(params.q ?? "").trim().toLowerCase();
  // A search looks through every order unless a tab is picked.
  const tab: Tab = TABS.find(([t]) => t === params.tab)?.[0] ?? (q ? "all" : "to-ship");

  let data: Awaited<ReturnType<typeof listOrders>>;
  try {
    data = await listOrders();
  } catch (err) {
    console.error("Admin order list failed", err);
    return (
      <>
        <AdminBar />
        <p className="msg err">Could not load orders from Razorpay. Please reload in a moment.</p>
      </>
    );
  }

  const matches = data.orders
    .map((order) => ({ order, stage: stageOf(order), n: notesOf(order) }))
    .filter(({ order, n }) =>
      !q || [order.id, n.name, n.phone, n.email, n.city, n.items, n.tracking_no]
        .some((v) => String(v ?? "").toLowerCase().includes(q)));
  const rows = matches.filter((r) => tab === "all" || r.stage === tab);
  const link = (t: Tab) => `/admin?${new URLSearchParams({ tab: t, ...(q ? { q } : {}) })}`;

  return (
    <>
      <AdminBar />
      <form className="adm-search" action="/admin">
        <input type="search" name="q" defaultValue={q} aria-label="Search orders" placeholder="Search name, phone, order ID, artwork or tracking number" />
        <button className="adm-btn">Search</button>
      </form>
      <nav className="adm-tabs" aria-label="Order status">
        {TABS.map(([t, label]) => (
          <Link key={t} href={link(t)} aria-current={t === tab ? "page" : undefined}>
            {label} <span>{t === "all" ? matches.length : matches.filter((r) => r.stage === t).length}</span>
          </Link>
        ))}
      </nav>

      {rows.length === 0 ? (
        <p className="adm-card adm-empty">{q ? "No orders match your search." : "No orders here."}</p>
      ) : (
        <ul className="adm-list">
          {rows.map(({ order, stage, n }) => (
            <li key={order.id}>
              <Link href={`/admin/orders/${order.id}`}>
                <span className="who"><b>{n.name || "No name"}</b><small>{n.city}</small></span>
                <span className="what">{n.items}</span>
                <span className="when">{indiaDate(order.created_at)}</span>
                <span className="sum">{rupees(order.amount)}</span>
                <span className={`adm-tag ${stage}`}>{STAGES[stage]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {tab === "unpaid" && rows.length > 0 ? (
        <p className="adm-note">These customers opened the payment window but did not pay. Do not ship these.</p>
      ) : null}
      {data.more ? (
        <p className="adm-note">Showing the latest 1,000 Razorpay orders. Older ones are in the Razorpay dashboard.</p>
      ) : null}
    </>
  );
}
