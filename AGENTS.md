# AGENTS.md

Astro Starlight docs site for runrunapi (all content in Spanish). Static output; no CI, no tests, no linter — `astro check` is the only verification step.

## Commands (Bun)

- `bun install`
- `bun run dev` / `bun run build` — Astro dev/build.
- `bun run check-types` — runs `astro check`

## Env

`.env` is required (copy `.env.example`): `PORT`, `APPWEB_URL`, `APPAPI_URL`, `APPSUPP_URL`. `src/constants.ts` is the single reader and deliberately has no fallbacks — a missing var fails its consumer. `dotenv/config` covers Astro; Bun auto-loads `.env` in scripts.

## API specs

The OpenAPI specs are versioned in `public/runrunapi.json` (Data API) and `public/whatsappapi.json` (WhatsApp API), and updated manually when the API changes. Neither dev nor build downloads them.

## Content & navigation

- Pages live in `src/content/docs/**` (`.md`/`.mdx`), written in Spanish — keep new content and code comments in Spanish.
- The sidebar in `astro.config.mjs` is hand-maintained: a new page without a matching entry is unreachable from nav.
- `src/pages/data/reference.astro` and `src/pages/whatsapp/reference.astro` render Scalar from the same-origin specs `/runrunapi.json` and `/whatsappapi.json` (avoids CORS).
- The `lucode-starlight` plugin provides the top nav, footer, and `ExtendDocsSchema` frontmatter extensions used in content (e.g. `hero`, `ContainerSection`).

## Quirks

- Image service is `passthroughImageService` (no native sharp). Only the SVG hero exists today; install sharp before adding raster images.
- `src/styles/global.css` bridges Scalar's CSS variables to Starlight tokens — Scalar ignores `data-theme`, so theme tweaks for the reference page go there.
- tsconfig extends `astro/tsconfigs/strict`.
