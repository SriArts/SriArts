"use client";

import { useActionState, useState } from "react";
import type { Shipping, Stage } from "@/lib/orders";
import { updateOrderAction } from "../../actions";

const COURIERS = ["Blue Dart", "Delhivery", "DTDC", "Ekart", "India Post", "Shadowfax", "XpressBees", "Hand delivery"];

export default function ShippingForm({ orderId, stage, shipping }: { orderId: string; stage: Stage; shipping: Shipping }) {
  const [state, action, busy] = useActionState(updateOrderAction, {});
  // Controlled, so typed details stay in place when saving fails.
  const [values, setValues] = useState(shipping);
  const field = (name: keyof Shipping) => ({
    name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setValues({ ...values, [name]: e.target.value }),
  });

  return (
    <>
      <form action={action} className="adm-form">
        <input type="hidden" name="order" value={orderId} />
        <label>Courier<input {...field("courier")} list="couriers" required maxLength={60} autoComplete="off" /></label>
        <datalist id="couriers">{COURIERS.map((c) => <option key={c} value={c} />)}</datalist>
        <label>Tracking number<input {...field("tracking_no")} maxLength={60} autoComplete="off" /></label>
        <label>
          Courier tracking link (optional)
          <input {...field("tracking_url")} type="url" maxLength={250} placeholder="https://" autoComplete="off" />
        </label>
        {state.error ? <p className="msg err" role="alert">{state.error}</p> : null}
        <button className={`adm-btn ${stage === "to-ship" ? "main" : ""}`} name="step" value={stage === "to-ship" ? "ship" : "save"} disabled={busy}>
          {stage === "to-ship" ? "Mark as shipped" : "Save shipping details"}
        </button>
      </form>
      {stage !== "to-ship" ? (
        <form action={action} className="adm-row adm-steps">
          <input type="hidden" name="order" value={orderId} />
          {stage === "shipped" ? (
            <>
              <button className="adm-btn main" name="step" value="deliver" disabled={busy}>Mark as delivered</button>
              <button className="adm-btn" name="step" value="undo-ship" disabled={busy}>Move back to To ship</button>
            </>
          ) : (
            <button className="adm-btn" name="step" value="undo-deliver" disabled={busy}>Move back to Shipped</button>
          )}
        </form>
      ) : null}
    </>
  );
}
