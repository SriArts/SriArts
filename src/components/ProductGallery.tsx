import Image from "next/image";

// All photos of a piece, stacked, so visitors can scroll through every angle.
export default function ProductGallery({ images, name, alts, whole }: { images: string[]; name: string; alts: string[]; whole?: boolean }) {
  return (
    <div className="pdp-imgs">
      {images.map((src, i) => (
        <div className={`pdp-img wm${whole ? " whole" : ""}`} key={src}>
          <Image
            src={src}
            alt={alts[i] ?? `${name}, view ${i + 1} of ${images.length}`}
            fill
            priority={i === 0}
            quality={90}
            sizes="(max-width: 900px) 100vw, 640px"
          />
        </div>
      ))}
    </div>
  );
}
