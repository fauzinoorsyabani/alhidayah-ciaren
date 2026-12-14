import React from "react";

interface OptimizedPictureProps {
  avif: string;
  webp: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}

export function OptimizedPicture({
  avif,
  webp,
  alt,
  width,
  height,
  className = "",
  priority = false,
}: OptimizedPictureProps) {
  return (
    <picture className="block w-full h-full">
      <source srcSet={avif} type="image/avif" />
      <source srcSet={webp} type="image/webp" />
      <img
        src={webp}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        className={className}
      />
    </picture>
  );
}
