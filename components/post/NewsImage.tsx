"use client";

import { useState } from "react";
import Image from "next/image";

import defaultPostImage from "@/components/post/default-post.png";

type NewsImageProps = {
  /** Absolute image URL parsed from the post, or null when it has none. */
  src: string | null;
  sizes: string;
  className?: string;
};

/**
 * Cover image of a news post. Falls back to the Dota 2 default artwork when the
 * post has no image or the image fails to load (dead links, hotlink blocks).
 *
 * News images come from many hosts (Steam clan CDN, PC Gamer, PCGamesN,
 * Flickr, YouTube), so they skip the Next.js optimizer and load directly. That
 * also means no `images.remotePatterns` entry is needed for each host.
 */
const NewsImage = ({ src, sizes, className }: NewsImageProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const useDefault = !src || failedSrc === src;

  return useDefault ? (
    <Image
      src={defaultPostImage}
      fill
      sizes={sizes}
      placeholder="blur"
      className={className}
      alt=""
    />
  ) : (
    <Image
      src={src}
      fill
      unoptimized
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={className}
      alt=""
    />
  );
};

export default NewsImage;
