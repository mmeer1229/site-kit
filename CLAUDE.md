# site-kit

Kit for spinning up Azure Static Web Apps brand sites. Read README.md for layout and the `new-site` skill for the workflow.

- CLI: `node scripts/kit.mjs` (no deps). Smoke test any kit change by generating a site (`new ../kit-smoke --preset landing --theme paramour`), running `npm run build` in it, then deleting it.
- Components are copy-in: keep them generic (props with sample defaults, theme tokens only, brand copy via `config/site.ts`).
- Never commit `ref/`, raw footage, or copyrighted reference scans.
