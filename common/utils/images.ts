import type { ImageLoaderProps } from "next/image";

/**
 * Hero and item art is served from Valve's Steam CDN, so new heroes and items
 * show up as soon as the OpenDota constants include them (no repo PNGs).
 */
export const STEAM_CDN = "https://cdn.cloudflare.steamstatic.com";
const DOTA_REACT = `${STEAM_CDN}/apps/dota2/images/dota_react`;

/** "npc_dota_hero_antimage" -> "antimage" */
export const heroSlug = (name: string) => name.replace(/^npc_dota_hero_/, "");

/** Landscape hero portrait (256x144). */
export const heroImageUrl = (name: string) =>
  `${DOTA_REACT}/heroes/${heroSlug(name)}.png`;

/** Small square-ish minimap icon (32x32). */
export const heroIconUrl = (name: string) =>
  `${DOTA_REACT}/heroes/icons/${heroSlug(name)}.png`;

/** Item art by item key, e.g. "blink". */
export const itemImageUrl = (key: string) =>
  `${DOTA_REACT}/items/${key.replace(/^item_/, "")}.png`;

/** Resolve a CDN-relative path from OpenDota constants (e.g. item.img). */
export const steamAssetUrl = (path: string) =>
  path.startsWith("http") ? path : `${STEAM_CDN}${path.replace(/\?$/, "")}`;

/**
 * next/image loader for Steam CDN assets. Images are served as-is by the CDN;
 * the width param only keeps next/image happy and helps caching.
 */
export const steamLoader = ({ src, width }: ImageLoaderProps) => {
  const url = steamAssetUrl(src);
  return `${url}${url.includes("?") ? "&" : "?"}w=${width}`;
};

/** Pass-through loader for fully-qualified external URLs (team logos, avatars). */
export const passthroughLoader = ({ src }: ImageLoaderProps) => src;
