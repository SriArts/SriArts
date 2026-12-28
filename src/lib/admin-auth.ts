import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

// One admin login, set with ADMIN_ID, ADMIN_PASSWORD and ADMIN_SESSION_SECRET.
const COOKIE = "sriarts-admin";
const DAYS = 7;

function config() {
  const { ADMIN_ID: id, ADMIN_PASSWORD: password, ADMIN_SESSION_SECRET: secret } = process.env;
  // Refuse to run with a missing or weak setup instead of letting anyone in.
  if (!id || !password || password.length < 12 || !secret || secret.length < 32) return null;
  return { id, password, secret };
}

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

// The ID and password are part of the signature, so changing either one logs everyone out.
function sign(expires: string, c: NonNullable<ReturnType<typeof config>>): string {
  return createHmac("sha256", c.secret).update(JSON.stringify([expires, c.id, c.password])).digest("hex");
}

export async function isAdmin(): Promise<boolean> {
  const c = config();
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!c || !expires || !signature) return false;
  return same(signature, sign(expires, c)) && Number(expires) > Date.now();
}

/** Call at the top of every admin page and action. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

// Best effort: each server instance keeps its own count. The long password is the real protection.
const WINDOW = 15 * 60_000;
const MAX_FAILS = 8;
const fails = new Map<string, { count: number; until: number }>();

/** Returns an error message, or null when logged in. */
export async function logIn(id: string, password: string): Promise<string | null> {
  const c = config();
  if (!c) return "The admin login is not set up yet.";

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  for (const [key, f] of fails) if (f.until < now) fails.delete(key);
  const entry = fails.get(ip) ?? { count: 0, until: now + WINDOW };
  if (entry.count >= MAX_FAILS) return "Too many attempts. Please wait 15 minutes and try again.";

  const idOk = same(id, c.id);
  const passwordOk = same(password, c.password);
  if (!idOk || !passwordOk) {
    fails.set(ip, { ...entry, count: entry.count + 1 });
    await new Promise((r) => setTimeout(r, 1000));
    return "Wrong ID or password.";
  }

  fails.delete(ip);
  const expires = String(now + DAYS * 86_400_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, c)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: DAYS * 86_400,
  });
  return null;
}

export async function logOut(): Promise<void> {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}
