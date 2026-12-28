"use server";

import { redirect } from "next/navigation";
import { logIn, logOut, requireAdmin } from "@/lib/admin-auth";
import { cleanOrderId, parseShipping, stageOf } from "@/lib/orders";
import { getOrder, updateNotes } from "@/lib/razorpay";

export type FormState = { error?: string };

const text = (form: FormData, key: string) => String(form.get(key) ?? "").slice(0, 300);

export async function loginAction(_: FormState, form: FormData): Promise<FormState> {
  const error = await logIn(text(form, "id").trim(), text(form, "password"));
  if (error) return { error };
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await logOut();
  redirect("/admin/login");
}

const FAILED = "Could not save to Razorpay. Please try again in a moment.";

/** Buttons on the order page: ship, save, deliver, undo-ship, undo-deliver. */
export async function updateOrderAction(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const id = cleanOrderId(form.get("order"));
  const step = text(form, "step");
  if (!id) return { error: "Order not found." };

  try {
    const found = await getOrder(id);
    if (!found) return { error: "Order not found." };
    const stage = stageOf(found.order, found.payments);
    const now = String(Math.floor(Date.now() / 1000));
    const stale = { error: "This order has changed. Please reload the page." };
    let changes: Record<string, string>;

    if (step === "ship" || step === "save") {
      if (stage !== "to-ship" && stage !== "shipped" && stage !== "delivered") return stale;
      const shipping = parseShipping(Object.fromEntries(form));
      if (typeof shipping === "string") return { error: shipping };
      changes = { ...shipping, ...(stage === "to-ship" ? { shipped_at: now } : {}) };
    } else if (step === "deliver") {
      if (stage !== "shipped") return stale;
      changes = { delivered_at: now };
    } else if (step === "undo-deliver") {
      if (stage !== "delivered") return stale;
      changes = { delivered_at: "" };
    } else if (step === "undo-ship") {
      if (stage !== "shipped") return stale;
      changes = { shipped_at: "" };
    } else {
      return stale;
    }
    await updateNotes(found.order, changes);
  } catch (err) {
    console.error("Order update failed", err);
    return { error: FAILED };
  }
  redirect(`/admin/orders/${id}?saved=1`);
}
