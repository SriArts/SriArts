import { createHash, createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { readStored, saveStored } from "@/lib/shop-server";

// One admin login, set with ADMIN_ID, ADMIN_PASSWORD and ADMIN_SESSION_SECRET. A password changed in the
// panel is stored hashed and wins, until ADMIN_PASSWORD itself is changed. That is how to get back in
// after forgetting it.
const COOKIE = "sriarts-admin";
const DAYS = 7;
export const MIN_PASSWORD = 10;

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

const hmac = (secret: string, value: unknown) =>
  createHmac("sha256", secret).update(JSON.stringify(value)).digest("hex");

const hashPassword = async (password: string, salt: string) =>
  ((await promisify(scrypt)(password, salt, 64)) as Buffer).toString("hex");

interface Config {
  id: string;
  secret: string;
  /** Changes with the password, so a new password logs everyone out. */
  passwordKey: string;
  /** Ties a password changed in the panel to the ADMIN_PASSWORD it replaces. */
  envKey: string;
  check: (password: string) => Promise<boolean>;
}

async function config(): Promise<Config | null> {
  const { ADMIN_ID: id, ADMIN_PASSWORD: password, ADMIN_SESSION_SECRET: secret } = process.env;
  // Refuse to run with a missing or weak setup instead of letting anyone in.
  if (!id || !password || password.length < MIN_PASSWORD || !secret || secret.length < 32) return null;
  const envKey = hmac(secret, ["env", password]);
  const changed = (await readStored()).password;
  if (changed?.replaces === envKey) {
    return {
      id, secret, envKey, passwordKey: changed.hash,
      check: async (p) => same(await hashPassword(p, changed.salt), changed.hash),
    };
  }
  return { id, secret, envKey, passwordKey: envKey, check: async (p) => same(p, password) };
}

const sign = (expires: string, c: Config) => hmac(c.secret, [expires, c.id, c.passwordKey]);

async function startSession(c: Config): Promise<void> {
  const expires = String(Date.now() + DAYS * 86_400_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires, c)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: DAYS * 86_400,
  });
}

export async function isAdmin(): Promise<boolean> {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!expires || !signature) return false;
  const c = await config();
  if (!c) return false;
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
  let c: Config | null;
  try {
    c = await config();
  } catch (err) {
    console.error("Admin login failed", err);
    return "Could not check your login just now. Please try again in a moment.";
  }
  if (!c) return "The admin login is not set up yet.";

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  for (const [key, f] of fails) if (f.until < now) fails.delete(key);
  const entry = fails.get(ip) ?? { count: 0, until: now + WINDOW };
  if (entry.count >= MAX_FAILS) return "Too many attempts. Please wait 15 minutes and try again.";

  const idOk = same(id.toLowerCase(), c.id.toLowerCase());
  const passwordOk = await c.check(password);
  if (!idOk || !passwordOk) {
    fails.set(ip, { ...entry, count: entry.count + 1 });
    await new Promise((r) => setTimeout(r, 1000));
    return "Wrong email or password.";
  }

  fails.delete(ip);
  await startSession(c);
  return null;
}

export async function logOut(): Promise<void> {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

/** Returns an error message, or null when changed. Every other device is logged out. */
export async function changePassword(current: string, next: string): Promise<string | null> {
  const c = await config();
  if (!c || !(await c.check(current))) {
    await new Promise((r) => setTimeout(r, 1000));
    return "Your current password is wrong.";
  }
  const salt = randomBytes(16).toString("hex");
  const hash = await hashPassword(next, salt);
  await saveStored((s) => ({ ...s, password: { salt, hash, replaces: c.envKey } }));
  await startSession({ ...c, passwordKey: hash });
  return null;
}
