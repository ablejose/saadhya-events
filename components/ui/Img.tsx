"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Resilient <img> wrapper used for all photography.
 * If the primary src fails to load (e.g. a placeholder URL that has gone stale,
 * or a Cloudinary asset not yet uploaded), it falls back to a deterministic
 * placeholder so the layout never shows a broken image.
 * Always lazy-loads and async-decodes.
 */
export function Img({
  src,
  alt,
  className,
  fallbackSeed,
  width = 1200,
  height = 1500,
  ...rest
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackSeed?: string;
  width?: number;
  height?: number;
} & Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "className">) {
  const [errored, setErrored] = useState(false);
  const seed = encodeURIComponent(fallbackSeed || alt || "saadhya");
  const fallback = `https://picsum.photos/seed/${seed}/${width}/${height}`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={errored ? fallback : src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
      onError={() => setErrored(true)}
      {...rest}
    />
  );
}
