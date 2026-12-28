import { POLICY } from "@/lib/policies";
import { getShop } from "@/lib/shop-server";

export default async function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  const { email } = await getShop();
  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Policies</span>
        <h1 style={{ fontSize: "clamp(44px, 7vw, 104px)" }}>{title}</h1>
        <p className="updated">Last updated {POLICY.updated}</p>
      </header>
      <div className="legal">
        {!POLICY.approved ? (
          <div className="draft-note">
            Draft wording, pending approval by SriArts. Details may change before launch.
          </div>
        ) : null}
        {children}
        <p>
          Questions? Email <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    </div>
  );
}
