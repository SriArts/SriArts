import Image from "next/image";
import { CATALOGUE } from "@/lib/products";

/** Photo for an ordered piece, found by name because that is what the order stores. */
export default function Artwork({ name, size }: { name: string; size: number }) {
  const base = name.replace(/ \([^)]*\)$/, "");
  const p = CATALOGUE.find((x) => x.name === base);
  return (
    <span className="adm-art">
      {p ? (
        <Image src={p.image} alt="" width={size} height={size} />
      ) : (
        <img className="none" src="/images/logo-mark.png" alt="" width={40} height={22} />
      )}
    </span>
  );
}
