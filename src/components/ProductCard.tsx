import Image from "next/image";
import Link from "next/link";
import {
  SALE,
  currentPrice,
  getCategory,
  inr,
  type Product,
} from "@/lib/products";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const now = currentPrice(product);
  return (
    <Link href={`/product/${product.slug}`} className="card">
      <div className="imgbox wm">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 380px"
          priority={priority}
        />
      </div>
      <div className="card-body">
        <span className="cat">{getCategory(product.category).name}</span>
        <h3>{product.name}</h3>
        <p className="desc">{product.description}</p>
        <div className="price-row">
          <span className="price">{inr(now)}</span>
          {SALE.active ? <span className="was">{inr(product.price)}</span> : null}
          {SALE.active ? <span className="tag tag-sale">{SALE.percent}% off</span> : null}
        </div>
        <span className={`tag ${product.madeToOrder ? "tag-mto" : "tag-ok"}`} style={{ alignSelf: "flex-start" }}>
          {product.madeToOrder ? "Made to order" : "Available now"}
        </span>
        <span className="more">Explore artwork →</span>
      </div>
    </Link>
  );
}
