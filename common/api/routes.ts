/**
 * Allowlist of OpenDota endpoints the app is permitted to request, with how
 * long each response may be cached on the server (seconds).
 *
 * Shared by the server fetcher and the `/api/opendota/*` route handler so
 * nothing outside this list can be proxied.
 */
export type OpenDotaRoute = {
  pattern: RegExp;
  revalidate: number;
  /** Query params forwarded to OpenDota. Anything else is dropped. */
  query?: readonly string[];
};

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export const OPENDOTA_ROUTES: readonly OpenDotaRoute[] = [
  { pattern: /^constants\/[a-z_]+$/, revalidate: DAY },
  { pattern: /^heroes$/, revalidate: DAY },
  { pattern: /^heroStats$/, revalidate: HOUR },
  { pattern: /^heroes\/\d+\/matches$/, revalidate: 5 * MINUTE },
  {
    pattern: /^heroes\/\d+\/(matchups|players|durations|itemPopularity)$/,
    revalidate: HOUR,
  },
  { pattern: /^benchmarks$/, revalidate: HOUR, query: ["hero_id"] },
  { pattern: /^rankings$/, revalidate: HOUR, query: ["hero_id"] },
  { pattern: /^publicMatches$/, revalidate: MINUTE, query: ["min_rank"] },
  { pattern: /^teams$/, revalidate: HOUR },
  { pattern: /^teams\/\d+$/, revalidate: 10 * MINUTE },
  { pattern: /^teams\/\d+\/(players|heroes|matches)$/, revalidate: 10 * MINUTE },
  { pattern: /^matches\/\d+$/, revalidate: HOUR },
];

export const findOpenDotaRoute = (path: string) =>
  OPENDOTA_ROUTES.find((route) => route.pattern.test(path));
