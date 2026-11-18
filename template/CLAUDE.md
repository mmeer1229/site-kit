# Site

Static marketing site: Vite + React + TypeScript + Tailwind 4 + motion, hosted on Azure Static Web Apps.

- Brand tokens: `src/theme.css` (brand / mist-* / ash-*). Brand copy: `src/config/site.ts`. Mark: `src/components/logo.tsx`.
- Components were copied in from site-kit and are owned by this repo: edit them freely.
- Effects CSS the components need: `src/effects.css`.
- Skills in `.claude/skills/`: `deploy-swa` (host it), `video-prep` (compress hero clips), `ai-assets` (Higgsfield workflow).
- Everything must stay self-hosted: the CSP in `staticwebapp.config.json` blocks external scripts/images/fonts.
- Respect `prefers-reduced-motion` in anything animated.
