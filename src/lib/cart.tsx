"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/products";
import { useShop } from "@/lib/shop-context";

export interface CartLine {
  slug: string;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  ready: boolean;
  count: number;
  subtotal: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  /** True when a saved item was dropped because it is sold out or no longer in the shop. */
  dropped: boolean;
  detailed: { product: Product; qty: number; lineTotal: number }[];
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sriarts-cart-v1";
const MAX_QTY = 10;
export const DROPPED_TEXT = "We removed an artwork from your cart because it is no longer available.";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [dropped, setDropped] = useState(false);
  const { currentPrice, getProduct } = useShop();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        const valid = parsed.filter((l) => Number.isInteger(l.qty) && l.qty > 0);
        const kept = valid.filter((l) => {
          const p = getProduct(l.slug);
          return p && !p.soldOut;
        });
        setLines(kept);
        setDropped(kept.length < valid.length);
      }
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
    // Runs once, to load the saved cart.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage may be unavailable (private mode) */
    }
  }, [lines, ready]);

  const add = useCallback((slug: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === slug);
      if (existing) {
        return prev.map((l) =>
          l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l,
        );
      }
      return [...prev, { slug, qty: Math.min(MAX_QTY, qty) }];
    });
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.slug !== slug)
        : prev.map((l) =>
            l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, qty) } : l,
          ),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const detailed = lines.flatMap((l) => {
      const product = getProduct(l.slug);
      if (!product || product.soldOut) return [];
      return [{ product, qty: l.qty, lineTotal: currentPrice(product) * l.qty }];
    });
    return {
      lines,
      ready,
      count: detailed.reduce((n, d) => n + d.qty, 0),
      subtotal: detailed.reduce((n, d) => n + d.lineTotal, 0),
      add,
      setQty,
      remove,
      clear,
      dropped,
      detailed,
    };
  }, [lines, ready, dropped, add, setQty, remove, clear, currentPrice, getProduct]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
