"use client";

import { useState } from "react";
import BuyButtons from "@/components/BuyButtons";
import { currentPrice, inr, type Product } from "@/lib/products";

export default function OptionBuy({ product }: { product: Product }) {
  const options = product.options ?? [];
  const [picked, setPicked] = useState(0);
  const option = options[picked];
  const slug = picked === 0 ? product.slug : `${product.slug}--${option.id}`;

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
