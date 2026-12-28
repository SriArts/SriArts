import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { STAGES, indiaDate, itemsOf, notesOf, receivedThisMonth, rupees, stageOf, type Stage } from "@/lib/orders";
import { listOrders } from "@/lib/razorpay";
import Artwork from "./Artwork";
import { Pending, Tabs } from "./Nav";
import Shell from "./Shell";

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
      <Shell>
        <h1>Orders</h1>
        <p className="msg err">Could not load orders from Razorpay. Please reload in a moment.</p>
      </Shell>
    );
  }

  const matches = data.orders
    .map((order) => ({ order, stage: stageOf(order), n: notesOf(order) }))
    .filter(({ order, n }) =>
      !q || [order.id, n.name, n.phone, n.email, n.city, n.items, n.tracking_no]
        .some((v) => String(v ?? "").toLowerCase().includes(q)));
  const rows = matches.filter((r) => tab === "all" || r.stage === tab);
  const link = (t: Tab) => `/admin?${new URLSearchParams({ tab: t, ...(q ? { q } : {}) })}`;

  const waiting = data.orders.filter((o) => stageOf(o) === "to-ship").length;
  const month = new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", month: "long" });

  return (
    <Shell>
      <header className="adm-head">
        <h1>{waiting === 0 ? "Nothing to ship" : `${waiting} ${waiting === 1 ? "order" : "orders"} to ship`}</h1>
        <p><b>{rupees(receivedThisMonth(data.orders))}</b> received in {month}</p>
      </header>

      <form className="adm-search" action="/admin" role="search">
        <input type="search" name="q" defaultValue={q} aria-label="Search orders" placeholder="Name, phone, artwork or order ID" />
        <button className="adm-btn">Search</button>
      </form>
      <Tabs active={tab}>
        {TABS.map(([t, label]) => (
          <Link key={t} href={link(t)} aria-current={t === tab ? "page" : undefined}>
            {label} <span>{t === "all" ? matches.length : matches.filter((r) => r.stage === t).length}</span>
            <Pending />
          </Link>
        ))}
      </Tabs>
      {tab === "unpaid" && rows.length > 0 ? (
        <p className="adm-note">These customers opened the payment window but did not pay. Do not ship these.</p>
      ) : null}

      {rows.length === 0 ? (
        <div className="adm-empty">
          <b>{q ? "No orders match your search" : tab === "to-ship" ? "You are all caught up" : `No ${tab === "all" ? "" : STAGES[tab].toLowerCase() + " "}orders yet`}</b>
          <p>{q ? "Try a name, phone number or order ID." : tab === "to-ship" ? "New paid orders appear here." : "Orders move here as their status changes."}</p>
          {q ? <Link className="adm-btn" href="/admin">Clear search</Link> : null}
        </div>
      ) : (
        <ul className="adm-list">
          {rows.map(({ order, stage, n }) => {
            const items = itemsOf(n.items);
            return (
              <li key={order.id}>
                <Link href={`/admin/orders/${order.id}`}>
                  <span className="art" data-more={items.length > 1 ? `+${items.length - 1}` : undefined}>
                    <Artwork name={items[0]?.name ?? ""} size={160} />
                  </span>
                  <span className="what">
                    <b>{items.map((x) => (x.qty > 1 ? `${x.name} × ${x.qty}` : x.name)).join(", ") || "Order"}</b>
                    <span>{n.name || "No name"}{n.city ? `, ${n.city}` : ""}</span>
                  </span>
                  <span className="when">{indiaDate(order.created_at)}</span>
                  <span className="sum">{rupees(order.amount)}</span>
                  <span className={`adm-tag ${stage}`}>{STAGES[stage]}</span>
                  <Pending />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      {data.more ? (
        <p className="adm-note">Showing the latest 1,000 Razorpay orders. Older ones are in the Razorpay dashboard.</p>
      ) : null}
    </Shell>
  );
}
