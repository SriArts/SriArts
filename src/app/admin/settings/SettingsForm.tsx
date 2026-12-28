"use client";

import { startTransition, useActionState, useState, type FormEvent, type ReactNode } from "react";
import type { SaveState } from "./actions";

type Action = (state: SaveState, form: FormData) => Promise<SaveState>;

export default function SettingsForm({
  title, about, action, button = "Save", clearOnSuccess = false, wide = false, children,
}: {
  title: string; about: string; action: Action; button?: string; clearOnSuccess?: boolean; wide?: boolean; children: ReactNode;
}) {
  const [changed, setChanged] = useState(false);
  const [state, run, busy] = useActionState(async (prev: SaveState, form: HTMLFormElement) => {
    const result = await action(prev, new FormData(form));
    if (result.ok) {
      setChanged(false);
      if (clearOnSuccess) form.reset();
    }
    return result;
  }, {});

  // Submitted by hand because React clears a form after its action, which would wipe typed changes.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    startTransition(() => run(form));
  }

  return (
    <form className={`adm-set${wide ? " wide" : ""}`} onSubmit={onSubmit} onChange={() => setChanged(true)} aria-label={title}>
      <header>
        <h2>{title}</h2>
        <p>{about}</p>
      </header>
      <div className="adm-card adm-form">
        {children}
        <div className="adm-save" data-changed={changed}>
          <button className="adm-btn main" disabled={busy}>{busy ? "Saving…" : button}</button>
          {/* A new change makes the last result out of date. */}
          {state.error ? <p className="err" role="alert">{state.error}</p>
            : changed ? <p>Not saved yet</p>
            : state.ok ? <p className="ok" role="status">{state.ok}</p> : null}
        </div>
      </div>
    </form>
  );
}
