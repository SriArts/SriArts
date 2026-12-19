"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="imgbox wm pdp-main">
        <Image
          key={images[i]}
          src={images[i]}
          alt={`${name}, view ${i + 1} of ${images.length}`}
          fill
          priority
          quality={90}
          sizes="(max-width: 860px) 100vw, 640px"
        />
      </div>
      {images.length > 1 ? (
        <div className="thumbs">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              className="thumbbtn"
              aria-label={`Show view ${idx + 1} of ${name}`}
              aria-pressed={idx === i}
              onClick={() => setI(idx)}
            >
              <Image src={src} alt="" fill sizes="90px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
