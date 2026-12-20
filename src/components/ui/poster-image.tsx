"use client";

import { Film } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

interface PosterImageProps {
  src: string | null | undefined;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Image wrapper for arbitrary backend-provided URLs.
 * Uses `unoptimized` since poster hosts are unknown, and falls back gracefully.
 */
export function PosterImage({ src, alt, className, priority, sizes }: PosterImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasImage = Boolean(src) && failedSrc !== src;

  if (!hasImage) {
    return (
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-elevated via-surface-2 to-brand-dark/40 p-3 text-center",
          className,
        )}
      >
        <Film className="size-8 text-subtle" />
        <span className="line-clamp-2 font-display text-lg tracking-wide uppercase">{alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src as string}
      alt={alt}
      fill
      unoptimized
      priority={priority}
      sizes={sizes ?? "(max-width: 768px) 50vw, 20vw"}
      onError={() => setFailedSrc(src ?? null)}
      className={cn("object-cover", className)}
    />
  );
}
