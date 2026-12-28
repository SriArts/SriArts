"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { inr } from "@/lib/products";
import { useShop } from "@/lib/shop-context";

export default function CartPage() {
  const { detailed, subtotal, setQty, remove, ready, dropped } = useCart();
  const { SALE, currentPrice, getCategory } = useShop();

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Your cart</span>
        <h1>Your selection</h1>
      </header>

      {dropped ? <p className="msg err" style={{ marginBottom: 24 }}>We removed an artwork from your cart because it is no longer available.</p> : null}
      {!ready ? null : detailed.length === 0 ? (
        <div className="panel" style={{ textAlign: "center", marginBottom: 90 }}>
          <p className="lede" style={{ margin: "0 auto 22px" }}>Your cart is empty. Every piece is waiting to be discovered.</p>
          <Link href="/gallery" className="btn btn-primary">Browse the gallery →</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div>
            {detailed.map(({ product: p, qty, lineTotal }) => (
              <div className="line" key={p.slug}>
                <Link href={`/product/${p.parent ?? p.slug}`} className="thumb wm">
                  <Image src={p.image} alt={p.name} fill sizes="96px" />
                </Link>
                <div>
                  <span className="cat">{getCategory(p.category).name}</span>
                  <h3>{p.name}</h3>
                  <div>
                    <span className="qty">
                      <button aria-label={`Decrease quantity of ${p.name}`} onClick={() => setQty(p.slug, qty - 1)}>−</button>
                      <span>{qty}</span>
                      <button aria-label={`Increase quantity of ${p.name}`} onClick={() => setQty(p.slug, qty + 1)}>+</button>
                    </span>
                    <button className="linkbtn" onClick={() => remove(p.slug)}>Remove</button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="price">{inr(lineTotal)}</div>
                  {qty > 1 ? <div className="was" style={{ textDecoration: "none" }}>{inr(currentPrice(p))} each</div> : null}
                  {SALE.active ? <div className="was">{inr(p.price * qty)}</div> : null}
                </div>
              </div>
            ))}
          </div>

          <aside className="summary">
            <h3>Order summary</h3>
            <div className="sum-row"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
            <div className="sum-row"><span>Shipping (India)</span><span style={{ color: "#1f7a33", fontWeight: 600 }}>Free</span></div>
            <div className="sum-row total"><span>Total</span><span>{inr(subtotal)}</span></div>
            <Link href="/checkout" className="btn btn-red btn-block" style={{ marginTop: 18 }}>Proceed to checkout →</Link>
            <p className="note">Each piece is handmade to order. Delivery timing is confirmed by SriArts after your order.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
