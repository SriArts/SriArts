import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { cache } from "react";
import { DEFAULT_SETTINGS, buildShop, type ShopSettings } from "@/lib/shop";

// Server only. Settings live in one private file in Vercel Blob storage.

export interface Stored {
  shop?: Partial<ShopSettings>;
  /** Where order alerts and enquiries go. */
  notifyEmail?: string;
  /** Set when the admin password was changed in the panel. See admin-auth.ts. */
  password?: { salt: string; hash: string; replaces: string };
}

// Live, preview and local copies are separate, so testing cannot change the live shop.
const FILE = `settings-${process.env.VERCEL_ENV ?? "local"}.json`;
const TAG = "settings";

const token = process.env.BLOB_READ_WRITE_TOKEN;

export const storageReady = () => Boolean(token);

async function read(): Promise<{ data: Stored; etag?: string }> {
  if (!storageReady()) return { data: {} };
  // Throws when storage is down. Falling back to the defaults could sell at the wrong price.
  const file = await get(FILE, {
    token, access: "private", useCache: false, abortSignal: AbortSignal.timeout(10_000),
  });
  if (!file || file.statusCode !== 200) return { data: {} };
  return { data: (await new Response(file.stream).json()) as Stored, etag: file.blob.etag };
}

/** The latest saved settings, straight from storage. */
export const readStored = async (): Promise<Stored> => (await read()).data;

export const settingsOf = (stored: Stored): ShopSettings => ({ ...DEFAULT_SETTINGS, ...stored.shop });

/** Changes the saved settings and refreshes the site. Throws if someone else saved meanwhile. */
export async function saveStored(change: (stored: Stored) => Stored): Promise<void> {
  if (!storageReady()) throw new Error("Settings storage is not connected.");
  const { data, etag } = await read();
  await put(FILE, JSON.stringify(change(data)), {
    token,
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    ...(etag ? { allowOverwrite: true, ifMatch: etag } : {}),
  });
  revalidateTag(TAG);
  revalidatePath("/", "layout");
}

export const isConflict = (err: unknown) => err instanceof BlobPreconditionFailedError;

// Pages use a saved copy, refreshed when settings change. The deployment ID gives each release a new copy.
const cachedSettings = unstable_cache(
  async () => settingsOf(await readStored()),
  ["settings", process.env.VERCEL_DEPLOYMENT_ID ?? "local"],
  { tags: [TAG], revalidate: 3600 },
);

export const getSettings = cache(cachedSettings);

/** The shop for showing pages. */
export const getShop = cache(async () => buildShop(await getSettings()));

/** The shop for taking payments: always the latest prices. */
export const getFreshShop = async () => buildShop(settingsOf(await readStored()));
