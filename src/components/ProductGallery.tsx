import Image from "next/image";

// All photos of a piece, stacked, so visitors can scroll through every angle.
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  return (
    <div className="pdp-imgs">
      {images.map((src, i) => (
        <div className="pdp-img wm" key={src}>
          <Image
            src={src}
            alt={images.length > 1 ? `${name}, view ${i + 1} of ${images.length}` : name}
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
