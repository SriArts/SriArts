"use client";

import { useState } from "react";
import BuyButtons from "@/components/BuyButtons";
import { inr, type Product } from "@/lib/products";
import { optionSlug } from "@/lib/shop";
import { useShop } from "@/lib/shop-context";

export default function OptionBuy({ product }: { product: Product }) {
  const { currentPrice } = useShop();
  const options = product.options ?? [];
  const [picked, setPicked] = useState(0);
  const slug = optionSlug(product, picked);

  return (
    <>
      <fieldset className="options">
        <legend>Choose an option</legend>
        {options.map((o, i) => (
          <label key={o.id}>
            <input type="radio" name="option" checked={i === picked} onChange={() => setPicked(i)} />
            <span>{o.label}</span>
            <b>{inr(currentPrice(o))}</b>
          </label>
        ))}
      </fieldset>
      <BuyButtons slug={slug} />
    </>
  );
}
