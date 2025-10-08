"use client";

import { useState } from "react";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  fallback?: string;
};

const DEFAULT_FALLBACK =
  "https://placehold.co/800x450/EEF2FF/3730A3?text=Brand";

export default function SafeImage({
  src,
  alt,
  className,
  fallback = DEFAULT_FALLBACK,
}: Props) {
  const [errored, setErrored] = useState(false);
  const finalSrc = !src || errored ? fallback : src;

  return (
    <img
      src={finalSrc}
      alt={alt}
      className={className}
      onError={() => setErrored(true)}
      loading="lazy"
    />
  );
}
