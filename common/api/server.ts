import { isRussianNewsItem } from "@/common/api/newsLanguage";
import { findOpenDotaRoute } from "@/common/api/routes";
import type { Post } from "@/types/index";

import "server-only";

const OPENDOTA_BASE_URL =
  process.env.OPENDOTA_API_URL ?? "https://api.opendota.com/api";
const STEAM_NEWS_URL =
  "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/";

export class UpstreamError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

/**
 * Fetch an allowlisted OpenDota endpoint on the server. Responses go through
 * the Next.js data cache, keyed by the full URL, so every hero/team/match id
 * gets its own cache entry.
 */
export async function fetchOpenDota<T = unknown>(
  path: string,
  searchParams?: URLSearchParams | Record<string, string>,
): Promise<T> {
  const route = findOpenDotaRoute(path);
  if (!route) {
    throw new UpstreamError(`Endpoint not allowed: ${path}`, 404);
  }

  const incoming = new URLSearchParams(searchParams);
  const query = new URLSearchParams();
  for (const key of route.query ?? []) {
    const value = incoming.get(key);
    if (value !== null) query.set(key, value);
  }
  if (process.env.OPENDOTA_API_KEY) {
    query.set("api_key", process.env.OPENDOTA_API_KEY);
  }

  const qs = query.toString();
  const url = `${OPENDOTA_BASE_URL}/${path}${qs ? `?${qs}` : ""}`;
  const response = await fetch(url, {
    next: { revalidate: route.revalidate, tags: ["opendota"] },
  });

  if (!response.ok) {
    throw new UpstreamError(
      `OpenDota responded ${response.status} for ${path}`,
      response.status,
    );
  }

  return response.json() as Promise<T>;
}

/**
 * How many items to request per item shown. Russian-language posts are
 * dropped after fetching, so ask Steam for extra to still fill the list.
 */
const STEAM_NEWS_OVERFETCH = 4;
const STEAM_NEWS_MAX_FETCH = 100;

/**
 * Latest Dota 2 news from Steam, without Russian-language posts, cached for
 * 15 minutes.
 */
export async function fetchSteamNews(count = 10): Promise<Post[]> {
  const fetchCount = Math.min(
    count * STEAM_NEWS_OVERFETCH,
    STEAM_NEWS_MAX_FETCH,
  );
  const url = `${STEAM_NEWS_URL}?appid=570&count=${fetchCount}`;
  const response = await fetch(url, {
    next: { revalidate: 15 * 60, tags: ["steam-news"] },
  });

  if (!response.ok) {
    throw new UpstreamError(
      `Steam news responded ${response.status}`,
      response.status,
    );
  }

  const { appnews } = (await response.json()) as {
    appnews: { newsitems: Post[] };
  };
  return appnews.newsitems
    .filter((item) => !isRussianNewsItem(item))
    .slice(0, count);
}
