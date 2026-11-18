---
name: new-site
description: Spin up a new brand/marketing site from site-kit (template + theme + components), customise it, and hand off to deploy-swa. Also use to add a component to an existing generated site, or to promote a component from a site back into the kit.
---

# New site from site-kit

CLI: `node scripts/kit.mjs list | new <dir> | add <component...>` (run from the kit repo; no dependencies).

## Create
1. **Interview, briefly**: brand name, vibe, one brand colour (hex, or a logo/photo to sample with `System.Drawing`; JPEG ink reads darker than it looks, so tune by eye and keep the hue), pages (landing + shop?), any hero footage.
2. Run: `node scripts/kit.mjs new ../<name> --theme starter --preset landing --name "<BRAND>"` (`--theme paramour` for the existing palette/logo). Without `--preset` you get header/footer only; add sections with `add`.
3. **Theme**: edit `src/theme.css`: `brand` + `brand-deep`, `mist-50..300` as pastel tints of the same hue, `ash-*` as cool greys. Brand-on-dark is low contrast (~3.6:1): small text on dark uses `mist-300`, not `brand`.
4. **Logo**: replace `src/components/logo.tsx` with the real mark as an SVG using `currentColor` (trace hand-drawn marks; redraw by eye and check the render). Update `public/favicon.svg`.
5. **Copy**: `src/config/site.ts` (name, tagline, nav, footer links) and the props passed in `src/App.tsx` (sample copy in About/Terminal/Marquee is placeholder). Placeholder boxes stand in until real photos exist.
6. Hero footage: `video-prep` skill (or `ai-assets` for Higgsfield).
7. Verify `npm run build`, then run the dev server and look at it. Hand off to `deploy-swa`.

## Add / update components
`node scripts/kit.mjs add shop-grid --dir ../<site>` copies the file(s) plus any `needs` and npm deps. Components are copied in, not linked: each site owns and may edit its copy; `--force` overwrites.

## Promote a component back into the kit
1. Make it generic: props with sample defaults, tokens only (`bg-brand`, `text-ash-700`; no hex, no brand names), brand copy via `src/config/site.ts`, imports relative (`./fx`, `./placeholder`, `./logo`).
2. Save as `components/<name>.tsx`, add an entry to `components/registry.json` (description, `needs`, `deps`), add any shared CSS to `template/src/effects.css`.
3. Smoke test: `node scripts/kit.mjs new ../kit-smoke --preset landing --theme paramour`, `npm run build` in it, delete it.
4. Commit.

## Known gaps
dripnation pieces not yet extracted: cart context, tiers, FAQ accordion, how-it-works, checkout + Azure Functions payments API. See `docs/dripnation-candidates.md`.
