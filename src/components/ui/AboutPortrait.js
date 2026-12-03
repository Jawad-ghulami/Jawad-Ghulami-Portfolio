"use client";

import Image from "next/image";
import { useCallback, useState } from "react";


export default function AboutPortrait({ src, alt, initials }) {
  const [failed, setFailed] = useState(false);

  // onError can be missed if the image failed before hydration, so also
  // check once when the element attaches
  const imageRef = useCallback((img) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label="Portrait placeholder"
        className="absolute inset-0 grid place-items-center bg-ink/[0.06]"
      >
        <span
          aria-hidden="true"
          className="font-display text-[clamp(4rem,12vw,8rem)] font-light tracking-[-0.04em] text-ink/25 [font-optical-sizing:auto]"
        >
          {initials}
        </span>
      </div>
    );
  }

  return (
    <Image
      ref={imageRef}
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1200px) 33vw, 100vw"
      className="object-cover object-[50%_22%] contrast-[1.05] grayscale"
      onError={() => setFailed(true)}
    />
  );
}
