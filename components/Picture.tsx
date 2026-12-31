"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/data/content";
import FlowerDrawing from "./FlowerDrawing";

/** A local photo that turns into a quiet drawing if the file is ever missing. */
export default function Picture({
  photo,
  sizes,
  className = "",
  fit = "cover",
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  fit?: "cover" | "contain";
}) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <span
        role="img"
        aria-label={photo.alt}
        className="grain absolute inset-0 flex items-center justify-center bg-[#eaded0]"
      >
        <FlowerDrawing kind="pressed" bloomed className="h-3/4 opacity-60" />
      </span>
    );
  }

  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      onError={() => setMissing(true)}
      className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
      style={{ objectPosition: fit === "cover" ? photo.focus : undefined }}
    />
  );
}
