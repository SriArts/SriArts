"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { buildShop, type Shop, type ShopSettings } from "@/lib/shop";

const ShopContext = createContext<Shop | null>(null);

export function ShopProvider({ settings, children }: { settings: ShopSettings; children: ReactNode }) {
  const shop = useMemo(() => buildShop(settings), [settings]);
  return <ShopContext.Provider value={shop}>{children}</ShopContext.Provider>;
}

export function useShop(): Shop {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("useShop must be used inside <ShopProvider>");
  return shop;
}
