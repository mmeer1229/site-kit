# site-kit

Spin up brand and marketing sites as static React apps on **Azure Static Web Apps**, from a shared kit of copy-in components, themes and Claude Code skills.

One command gives you a new repo-ready site: Vite + React 19 + TypeScript + Tailwind 4 + `motion`, a locked-down SWA config, and a GitHub Actions deploy workflow. Extracted from two production sites (Paramour and Drip Nation).

## Quick start

Requires Node 22+ (Vite 8). The CLI has no dependencies.

```bash
git clone https://github.com/mmeer1229/site-kit.git
cd site-kit

node scripts/kit.mjs list                                              # components, themes, presets
node scripts/kit.mjs new ../my-brand --theme starter --preset landing --name "MY BRAND"
cd ../my-brand && npm run dev
```

Add components to an existing site later:

```bash
node scripts/kit.mjs add shop-grid hero-parallax --dir ../my-brand
```

### CLI

| Command | What it does |
|---|---|
| `list` | Print available components, themes and presets |
| `new <dir> [--theme t] [--preset p] [--name "Brand"] [--no-install]` | Scaffold a site from `template/`, apply a theme and optional preset, run `npm install` |
| `add <component...> [--dir .] [--force] [--no-install]` | Copy components (plus anything they `need`) into `src/components/` and merge their npm deps. Existing files are skipped unless `--force` |

## What's in the kit

| Path | What |
|---|---|
| `template/` | Base app: Vite + React + TS + Tailwind 4 + motion, `staticwebapp.config.json` (CSP, security headers, mp4 MIME), GitHub Actions deploy workflow |
| `components/` | Copy-in component library + `registry.json` (description, `needs`, npm deps). Each site owns its copy, so there's no package to version |
| `themes/` | Brand tokens (`theme.css`), logo mark (`logo.tsx`), copy and nav (`site.ts`), favicon. Ships `starter` and `paramour` |
| `presets/` | Ready page compositions. `landing` = dark parallax landing page + `/shop` |
| `assets/` | Reusable media (CRT-static hero loop and poster) |
| `.claude/skills/` | Claude Code skills for the workflow (see below) |
| `scripts/kit.mjs` | The CLI |

### Components

| Name | Description |
|---|---|
| `placeholder` | Empty X-box standing in for photos (light/dark) |
| `fx` | `Reveal` (fade-up + glitch), `Scramble` (text decode), `ImageReveal` (scanline unmask) |
| `header-footer` | Fixed dark header with decoding nav + light footer, driven by `src/config/site.ts` |
| `hero-parallax` | Full-screen 4-layer scroll parallax hero, glitch title, optional looping video |
| `marquee` | Brand-colour scrolling ticker band |
| `lookbook-carousel` | Embla carousel of image slides with unmask reveal |
| `terminal` | Fake boot-sequence terminal that types in on scroll |
| `about` | Headline, paragraphs and three value cards |
| `shop-grid` | Product grid with tags, sold-out state and Buy links (no checkout) |
| `interactive-waves` | Canvas wave-line background that reacts to the cursor |
| `image-stack` | Draggable stacked image deck |

## Theme contract

Components only use these Tailwind colour tokens, so a new brand is one new `theme.css`:

- `brand`, `brand-deep`
- `mist-50` … `mist-300`: pastel tints of the brand colour
- `ash-100` … `ash-900`: cool greys (`ash-900` is the dark/terminal background)

To add a theme, copy `themes/starter/`, change the tokens, logo, copy and favicon, then `new ... --theme <name>`.

## Workflow with Claude Code

Open this repo in [Claude Code](https://claude.com/claude-code) and the skills in `.claude/skills/` drive the whole flow:

1. **`new-site`**: interviews you, scaffolds the site, sets theme, logo and copy.
2. **`video-prep`** / **`ai-assets`**: compress footage into a web-ready hero loop, or generate one.
3. **`deploy-swa`**: creates the GitHub repo and a Free-tier Azure Static Web App, sets the deploy secret, ships the first deploy.

Also included: `frontend-design`, `design-md-library` (84 design-system references), `seo-aeo-best-practices` and `web-design-guidelines`. `deploy-swa`, `video-prep` and `ai-assets` are copied into every generated site.

## Conventions

- **Self-hosted everything.** The CSP blocks external scripts, images and fonts; fonts come from `@fontsource`.
- **Reduced motion is respected**, including Windows "Animation effects: off".
- **Components stay generic**: props with sample defaults, theme tokens only, brand copy via `config/site.ts`.
- **`ref/` is gitignored** in the kit and every generated site. Keep raw references and uncompressed footage there.
- Sample copy and placeholder boxes are placeholders, not content.

## Contributing to the kit

Smoke test any kit change by generating a throwaway site and building it:

```bash
node scripts/kit.mjs new ../kit-smoke --preset landing --theme paramour
cd ../kit-smoke && npm run build
cd .. && rm -rf kit-smoke
```

Ideas not yet extracted are tracked in [`docs/dripnation-candidates.md`](docs/dripnation-candidates.md).

## Licence

[MIT](LICENSE). Bundled third-party skills keep their own licences: `design-md-library` (MIT, VoltAgent) and `frontend-design` (Apache-2.0); see the `LICENSE` file in each skill folder. The brand names in `design-md-library` belong to their owners and are used for reference only.
