import Image from "next/image";
import { MIN_PASSWORD, requireAdmin } from "@/lib/admin-auth";
import { CATALOGUE } from "@/lib/products";
import { optionSlug } from "@/lib/shop";
import { readStored, settingsOf, storageReady } from "@/lib/shop-server";
import AdminBar from "../AdminBar";
import SettingsForm from "./SettingsForm";
import { saveContact, savePassword, saveProducts, saveSale } from "./actions";

export default async function SettingsPage() {
  await requireAdmin();
  const stored = await readStored();
  const { sale, prices, status, email, instagram } = settingsOf(stored);
  const products = [...CATALOGUE].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <AdminBar />
      <h1 className="adm-h1">Settings</h1>
      {!storageReady() ? <p className="msg err">Settings storage is not connected yet, so changes cannot be saved.</p> : null}

      <SettingsForm title="Sale" action={saveSale}>
        <label className="adm-check">
          <input type="checkbox" name="active" defaultChecked={sale.active} /> Sale is on for every artwork
        </label>
        <label className="adm-short">Discount (%)
          <input type="number" name="percent" min={1} max={90} required defaultValue={sale.percent} />
        </label>
      </SettingsForm>

      <SettingsForm title="Artworks and prices" action={saveProducts}>
        <p className="adm-note">
          Enter normal prices in rupees. The sale discount is taken off automatically. Sold out pieces stay on the
          site but cannot be bought. Hidden pieces do not appear at all.
        </p>
        <ul className="adm-products">
          {products.map((p) => (
            <li key={p.slug}>
              <Image src={p.image} alt="" width={56} height={56} />
              <b>{p.name}</b>
              <div className="prices">
                {(p.options ?? [{ label: "Price", price: p.price }]).map((o, i) => {
                  const slug = p.options ? optionSlug(p, i) : p.slug;
                  return (
                    <label key={slug}>{o.label} (₹)
                      <input
                        type="number" name={`price:${slug}`} min={1} max={1000000} step={1} required
                        defaultValue={prices[slug] ?? o.price} aria-label={`${p.name}: ${o.label} in rupees`}
                      />
                    </label>
                  );
                })}
              </div>
              <label>Status
                <select name={`status:${p.slug}`} defaultValue={status[p.slug] ?? "on"} aria-label={`${p.name}: status`}>
                  <option value="on">Available</option>
                  <option value="sold-out">Sold out</option>
                  <option value="hidden">Hidden</option>
                </select>
              </label>
            </li>
          ))}
        </ul>
      </SettingsForm>

      <SettingsForm title="Shop details" action={saveContact}>
        <label>Contact email shown on the site<input type="email" name="email" required maxLength={120} defaultValue={email} /></label>
        <label>Instagram name<input name="instagram" required maxLength={120} defaultValue={instagram} autoCapitalize="none" /></label>
        <label>Send order alerts and enquiries to
          <input type="email" name="notifyEmail" required maxLength={120} defaultValue={stored.notifyEmail || process.env.NOTIFY_EMAIL || email} />
        </label>
      </SettingsForm>

      <SettingsForm title="Admin password" action={savePassword} button="Change password" clearOnSuccess>
        <label>Current password<input type="password" name="current" required autoComplete="current-password" /></label>
        <label>New password (at least {MIN_PASSWORD} characters)
          <input type="password" name="next" required minLength={MIN_PASSWORD} maxLength={200} autoComplete="new-password" />
        </label>
        <label>New password again<input type="password" name="again" required autoComplete="new-password" /></label>
      </SettingsForm>
    </>
  );
}
