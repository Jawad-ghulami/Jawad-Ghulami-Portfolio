"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

/*
 * AboutPortrait: your portrait, or a JG monogram placeholder.
 *
 * WHERE TO PUT YOUR PORTRAIT
 *   1. Save the photo as   public/images/jawad-portrait.jpg
 *      (create the public/images folder if it does not exist).
 *   2. That file is served at /images/jawad-portrait.jpg, which is the
 *      path already set in src/data/about.js (the `portrait` export).
 *      If you use another name or format, e.g. .webp, update `src` there.
 *   3. Best results: a portrait-orientation photo, about 3:4, at least
 *      900 x 1200 px, head and shoulders, with the face in the upper
 *      half. The panel is cropped with object-cover toward the top.
 *
 * If the file is missing, cannot load, or `src` is empty, the monogram is
 * shown instead at exactly the same size, so the layout never changes.
 * The image is shown in greyscale (the grayscale class below); remove it
 * to show your photo in colour.
 */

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
