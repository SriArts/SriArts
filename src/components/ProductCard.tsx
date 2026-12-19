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
          quality={90}
          sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 400px"
          priority={priority}
        />
        <div className="card-tags">
          <span className={`tag ${product.madeToOrder ? "tag-mto" : "tag-ok"}`}>
            {product.madeToOrder ? "Made to order" : "Available now"}
          </span>
          {SALE.active ? <span className="tag tag-sale">{SALE.percent}% off</span> : null}
        </div>
        <div className="card-over">
          <span className="cat">{getCategory(product.category).name}</span>
          <h3>{product.name}</h3>
          <div className="price-row">
            <span className="price">{inr(now)}</span>
            {SALE.active ? <span className="was">{inr(product.price)}</span> : null}
          </div>
        </div>
      </div>
      <div className="card-body">
        <p className="desc">{product.description}</p>
        <span className="more">Explore artwork →</span>
      </div>
    </Link>
  );
}
