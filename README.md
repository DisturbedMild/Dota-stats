# Dota Stats

Dota 2 statistics built with Next.js 16 (App Router), React 19, TanStack Query and Tailwind, using data from [OpenDota](https://docs.opendota.com/) and Steam news.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` / `npm run build` / `npm start`
- `npm run check-types` generates Next.js route types and runs `tsc`
- `npm run eslint` runs ESLint (flat config in `eslint.config.mjs`)

## Data layer

All upstream requests happen on the server, in `common/api/server.ts`.

- `common/api/routes.ts` is the allowlist of OpenDota endpoints and how long each is cached.
- `app/api/opendota/[...path]` proxies allowlisted endpoints for client components, with `Cache-Control` headers.
- `common/api/index.tsx` has the React Query hooks. Each query key is the full endpoint path, so every hero, team and match id has its own cache entry.
- Server components (such as the home page news) call `common/api/server.ts` directly.

### Environment variables (optional)

| Name | Purpose |
| --- | --- |
| `OPENDOTA_API_KEY` | OpenDota API key for higher rate limits. Server-only. |
| `OPENDOTA_API_URL` | Override the OpenDota base URL (for example a local mock). |
