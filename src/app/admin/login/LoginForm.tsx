"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";

export default function LoginForm() {
  const [state, action, busy] = useActionState(loginAction, {});
  return (
    <form action={action} className="adm-form">
      <label>Email<input name="id" type="email" required autoComplete="username" autoCapitalize="none" /></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
      {state.error ? <p className="msg err" role="alert">{state.error}</p> : null}
      <button className="adm-btn main" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
    </form>
  );
}
