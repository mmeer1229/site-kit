# site-kit

Spin up brand/marketing sites as static React apps hosted on Azure Static Web Apps, from a shared kit of components, themes and Claude skills. Extracted from the Paramour and Drip Nation sites.

```
node scripts/kit.mjs list                                   # components, themes, presets
node scripts/kit.mjs new ../my-brand --theme starter --preset landing --name "MY BRAND"
node scripts/kit.mjs add shop-grid hero-parallax --dir ../my-brand
```

| Path | What |
|---|---|
| `template/` | Vite + React + TS + Tailwind 4 + motion base, SWA config (CSP, headers, mp4 mime), GitHub Actions deploy workflow |
| `components/` | Copy-in library + `registry.json` (needs, npm deps). Each site owns its copy; no package to version |
| `themes/` | Brand tokens (`theme.css`), mark (`logo.tsx`), copy/nav (`site.ts`), favicon. `starter`, `paramour` |
| `presets/` | Ready page compositions. `landing` = dark parallax landing + `/shop` |
| `assets/` | Reusable media (CRT-static hero loop) |
| `.claude/skills/` | `new-site`, `deploy-swa`, `video-prep`, `ai-assets` (Higgsfield). The last three are copied into every generated site |

## Workflow
1. `new-site` skill: interview, scaffold, theme, logo, copy.
2. `video-prep` / `ai-assets` for hero footage.
3. `deploy-swa`: GitHub repo + Azure Free SWA + secret + first deploy.

## Theme contract
Components only use `brand`, `brand-deep`, `mist-50..300` (pastel tints of brand), `ash-100..900` (cool greys; `ash-900` is the dark/terminal background). A new brand is one new `theme.css`.

## Conventions
- Everything self-hosted (the CSP blocks external scripts/images/fonts).
- Motion respects `prefers-reduced-motion`; Windows "Animation effects: off" counts as reduced motion.
- `ref/` (raw references, uncompressed footage) is gitignored in every site.
- Sample copy and placeholder boxes are placeholders, not content.

## Provenance / to verify
- `assets/crt-static/` is a stock clip supplied by the owner (Pexels-style file name); confirm its licence before reusing it on a client/commercial site.
- Components from Drip Nation (`interactive-waves`, `image-stack`) are copied verbatim and import `@/lib/utils`.
