"use client";

import { useState } from "react";
import Image from "next/image";

interface TeamAvatarProps {
  src?: string;
  alt: string;
  placeholderText?: string;
  className?: string;
}

export default function TeamAvatar({
  src,
  alt,
  placeholderText = "Photo soon",
  className = "",
}: TeamAvatarProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative rounded-full overflow-hidden bg-foreground-light/10 flex items-center justify-center ${className}`}
    >
      {src && !hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          className="object-cover object-top"
          onError={() => setHasError(true)}
        />
      ) : (
        <span className="text-foreground-light/40 text-xs text-center px-2">
          {placeholderText}
        </span>
      )}
    </div>
  );
}
