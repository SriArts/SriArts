"use server";

import { MIN_PASSWORD, changePassword, requireAdmin } from "@/lib/admin-auth";
import { alertAddress, sendMail } from "@/lib/mail";
import { parseContact, parseProducts, parseSale, type ShopSettings } from "@/lib/shop";
import { isConflict, saveStored, storageReady } from "@/lib/shop-server";

export type SaveState = { error?: string; ok?: string };

async function save(work: () => Promise<SaveState>): Promise<SaveState> {
  await requireAdmin();
  if (!storageReady()) return { error: "Settings storage is not connected yet." };
  try {
    return await work();
  } catch (err) {
    if (isConflict(err)) return { error: "The settings changed while you were saving. Please reload and try again." };
    console.error("Saving settings failed", err);
    return { error: "Could not save. Please try again in a moment." };
  }
}

const saveShop = (changes: Partial<ShopSettings>) =>
  saveStored((s) => ({ ...s, shop: { ...s.shop, ...changes } }));

export async function saveSale(_: SaveState, form: FormData): Promise<SaveState> {
  return save(async () => {
    const parsed = parseSale(Object.fromEntries(form));
    if (typeof parsed === "string") return { error: parsed };
    await saveShop(parsed);
    return { ok: parsed.sale.active ? `Saved. The ${parsed.sale.percent}% sale is on.` : "Saved. The sale is off." };
  });
}

export async function saveProducts(_: SaveState, form: FormData): Promise<SaveState> {
  return save(async () => {
    const parsed = parseProducts(Object.fromEntries(form));
    if (typeof parsed === "string") return { error: parsed };
    await saveShop(parsed);
    return { ok: "Saved. The shop is updated." };
  });
}

export async function saveContact(_: SaveState, form: FormData): Promise<SaveState> {
  return save(async () => {
    const parsed = parseContact(Object.fromEntries(form));
    if (typeof parsed === "string") return { error: parsed };
    const { notifyEmail, ...contact } = parsed;
    const changed = notifyEmail !== (await alertAddress());
    // A wrong address here would silently lose order alerts, so prove it works first.
    if (changed) {
      const { sent } = await sendMail({
        to: notifyEmail,
        subject: "SriArts order alerts will come here",
        html: "<p>This is a test. New SriArts orders and enquiries will be sent to this address.</p>",
      });
      if (!sent)
        return { error: "Nothing was saved: the email service could not send to the new alert address. Until SriArts has its own verified domain, it can only send to the address it was signed up with." };
    }
    await saveStored((s) => ({
      ...s,
      shop: { ...s.shop, ...contact },
      ...(changed ? { notifyEmail } : {}),
    }));
    return { ok: changed ? `Saved. We sent a test email to ${notifyEmail}.` : "Saved." };
  });
}

export async function savePassword(_: SaveState, form: FormData): Promise<SaveState> {
  return save(async () => {
    const get = (k: string) => String(form.get(k) ?? "");
    const next = get("next");
    if (next.length < MIN_PASSWORD) return { error: `The new password needs at least ${MIN_PASSWORD} characters.` };
    if (next.length > 200) return { error: "The new password is too long." };
    if (next !== get("again")) return { error: "The new passwords do not match." };
    const error = await changePassword(get("current"), next);
    return error ? { error } : { ok: "Password changed. Other devices have been logged out." };
  });
}
