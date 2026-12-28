import Image from "next/image";
import { MIN_PASSWORD, requireAdmin } from "@/lib/admin-auth";
import { CATALOGUE } from "@/lib/products";
import { optionSlug } from "@/lib/shop";
import { readStored, settingsOf, storageReady } from "@/lib/shop-server";
import Shell from "../Shell";
import SettingsForm from "./SettingsForm";
import { saveContact, savePassword, saveProducts, saveSale } from "./actions";

export default async function SettingsPage() {
  await requireAdmin();
  const stored = await readStored();
  const { sale, prices, status, email, instagram } = settingsOf(stored);
  const products = [...CATALOGUE].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <Shell>
      <h1>Settings</h1>
      {!storageReady() ? <p className="msg err">Settings storage is not connected yet, so changes cannot be saved.</p> : null}

      <SettingsForm title="Sale" about="One discount for every artwork. Prices update across the shop as soon as you save." action={saveSale}>
        <label className="adm-check">
          <input type="checkbox" name="active" defaultChecked={sale.active} /> <span>Put the whole shop on sale</span>
        </label>
        <label className="adm-short">Discount (%)
          <input type="number" name="percent" min={1} max={90} required defaultValue={sale.percent} />
        </label>
      </SettingsForm>

      <SettingsForm
        title="Artworks and prices"
        about="Enter normal prices; any sale discount is taken off for you. Sold out pieces stay on the site but cannot be bought. Hidden pieces do not appear at all."
        action={saveProducts} wide
      >
        <ul className="adm-products">
          {products.map((p) => (
            <li key={p.slug} className={p.options ? "multi" : undefined}>
              <Image src={p.image} alt="" width={144} height={144} />
              <b>{p.name}</b>
              <div className="prices">
                {(p.options ?? [{ label: "Price", price: p.price }]).map((o, i) => {
                  const slug = p.options ? optionSlug(p, i) : p.slug;
                  return (
                    <label key={slug}>{o.label}
                      <span className="rupee"><input
                        type="number" name={`price:${slug}`} min={1} max={1000000} step={1} required
                        defaultValue={prices[slug] ?? o.price} aria-label={`${p.name}: ${o.label} in rupees`}
                      /></span>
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

      <SettingsForm title="Shop details" about="Changing the alert address sends a test email to it first." action={saveContact}>
        <label>Contact email shown on the site<input type="email" name="email" required maxLength={120} defaultValue={email} /></label>
        <label>Instagram name<input name="instagram" required maxLength={120} defaultValue={instagram} autoCapitalize="none" /></label>
        <label>Send order alerts and enquiries to
          <input type="email" name="notifyEmail" required maxLength={120} defaultValue={stored.notifyEmail || process.env.NOTIFY_EMAIL || email} />
        </label>
      </SettingsForm>

      <SettingsForm title="Admin password" about="Changing it logs out every other device." action={savePassword} button="Change password" clearOnSuccess>
        {/* Lets password managers update the right login. */}
        <input type="text" name="username" autoComplete="username" defaultValue={process.env.ADMIN_ID} readOnly hidden />
        <label>Current password<input type="password" name="current" required autoComplete="current-password" /></label>
        <label>New password (at least {MIN_PASSWORD} characters)
          <input type="password" name="next" required minLength={MIN_PASSWORD} maxLength={200} autoComplete="new-password" />
        </label>
        <label>New password again<input type="password" name="again" required autoComplete="new-password" /></label>
      </SettingsForm>
    </Shell>
  );
}
