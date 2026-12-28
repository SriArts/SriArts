"use client";

import { startTransition, useActionState, type FormEvent, type ReactNode } from "react";
import type { SaveState } from "./actions";

type Action = (state: SaveState, form: FormData) => Promise<SaveState>;

export default function SettingsForm({
  title, action, button = "Save", clearOnSuccess = false, children,
}: {
  title: string; action: Action; button?: string; clearOnSuccess?: boolean; children: ReactNode;
}) {
  const [state, run, busy] = useActionState(async (prev: SaveState, form: HTMLFormElement) => {
    const result = await action(prev, new FormData(form));
    if (result.ok && clearOnSuccess) form.reset();
    return result;
  }, {});

  // Submitted by hand because React clears a form after its action, which would wipe typed changes.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    startTransition(() => run(form));
  }

  return (
    <form className="adm-card adm-form" onSubmit={onSubmit} aria-label={title}>
      <h2>{title}</h2>
      {children}
      {state.error ? <p className="msg err" role="alert">{state.error}</p> : null}
      {state.ok ? <p className="msg ok" role="status">{state.ok}</p> : null}
      <button className="adm-btn main" disabled={busy}>{busy ? "Saving…" : button}</button>
    </form>
  );
}
