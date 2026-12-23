"use client";

import type { ImageLoaderProps } from "next/image";

// Maps /images/projects/name.webp to the file created by
// scripts/resize-images.mjs.
export default function imageLoader({ src, width }: ImageLoaderProps) {
  return src
    .replace("/projects/", "/generated/")
    .replace(/\.webp$/, `-${width}.webp`);
}
