/**
 * Finds the cover image of a Steam news item. GetNewsForApp returns `contents`
 * in several shapes depending on the feed, so each one is handled here:
 *
 * - Steam BBCode: `[img]{STEAM_CLAN_LOC_IMAGE}/3703047/hash.png[/img]`
 * - Steam BBCode with attribute: `[img src="{STEAM_CLAN_LOC_IMAGE}/..."][/img]`
 * - Plain BBCode URL: `[img]https://...[/img]` or `[img src="https://..."]`
 * - HTML from press feeds (PC Gamer, PCGamesN): `<img src="https://...">`,
 *   sometimes HTML-escaped as `&lt;img src=&quot;...&quot;&gt;`
 * - YouTube embeds: `[previewyoutube=VIDEO_ID;full][/previewyoutube]`
 * - No image at all, in which case the caller shows a default.
 *
 * The first image in the post wins, because that is the one Steam shows as the
 * header.
 */

/** Steam serves clan (announcement) images from here. */
export const STEAM_CLAN_IMAGE_BASE = "https://clan.akamai.steamstatic.com/images";

/** `{STEAM_CLAN_IMAGE}`, `{STEAM_CLAN_LOC_IMAGE}` and similar placeholders. */
const STEAM_PLACEHOLDER = /^\{STEAM_[A-Z_]*IMAGE\}/;

const decodeEntities = (text: string) =>
  text
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&amp;/gi, "&");

/**
 * Turn whatever a post put in an image tag into an absolute https URL, or null
 * when it is not something a browser can load.
 */
export function resolveNewsImageUrl(raw: string): string | null {
  let url = decodeEntities(raw.trim()).replace(/^["']|["']$/g, "");
  if (!url) return null;

  if (STEAM_PLACEHOLDER.test(url)) {
    const path = url.replace(STEAM_PLACEHOLDER, "").replace(/^\/+/, "");
    return path ? `${STEAM_CLAN_IMAGE_BASE}/${path}` : null;
  }
  if (url.startsWith("//")) url = `https:${url}`;
  if (url.startsWith("http://")) url = `https://${url.slice("http://".length)}`;
  if (!url.startsWith("https://")) return null;

  try {
    return new URL(url).toString();
  } catch {
    return null;
  }
}

type Candidate = { index: number; raw: string; youtube?: boolean };

const PATTERNS: { regex: RegExp; youtube?: boolean }[] = [
  // [img]URL[/img]
  { regex: /\[img\]\s*([^[\]\s]+?)\s*\[\/img\]/gi },
  // [img src="URL" ...] (closing tag optional)
  { regex: /\[img\s+[^\]]*?src\s*=\s*["']?([^"'\]\s]+)/gi },
  // <img ... src="URL" ...>
  { regex: /<img\b[^>]*?\ssrc\s*=\s*["']?([^"'>\s]+)/gi },
  // [previewyoutube=ID;full]
  { regex: /\[previewyoutube=([\w-]{6,})/gi, youtube: true },
];

/** Absolute URL of the first image in a news post, or null if it has none. */
export function getNewsImage(contents: string | null | undefined): string | null {
  if (!contents) return null;
  // Press feeds sometimes arrive with their HTML escaped.
  const text = /&lt;img/i.test(contents) ? decodeEntities(contents) : contents;

  const candidates: Candidate[] = [];
  for (const { regex, youtube } of PATTERNS) {
    for (const match of text.matchAll(regex)) {
      candidates.push({ index: match.index ?? 0, raw: match[1], youtube });
    }
  }
  candidates.sort((a, b) => a.index - b.index);

  for (const candidate of candidates) {
    const url = candidate.youtube
      ? `https://i.ytimg.com/vi/${candidate.raw}/hqdefault.jpg`
      : resolveNewsImageUrl(candidate.raw);
    if (url) return url;
  }
  return null;
}
