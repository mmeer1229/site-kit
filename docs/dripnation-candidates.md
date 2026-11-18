# Drip Nation pieces not yet extracted

Source: `C:\Users\moham\repositories\dripnation`. Extracted so far: `interactive-waves`, `image-stack`.

| Piece | Why it isn't in the kit yet |
|---|---|
| `lib/cart.tsx` (cart context) | Needed only for real shops; a static marketing site links out to checkout instead |
| `pages/checkout.tsx` + `api/src/functions/payments.ts` | Azure Functions payments API; needs its own template variant (`api/`, CSP `connect-src`, secrets) |
| `home/tiers.tsx`, `faq.tsx`, `how-it-works.tsx`, `highlight-stack.tsx` | Driven by the `mysteryBox` config in `config/site.ts` and shadcn primitives (accordion, card, badge, button) |
| `layout/header.tsx` / `footer.tsx` (with Sheet mobile menu, cart badge) | Uses shadcn `Sheet`; kit's `header-footer` is simpler |
| shadcn `ui/*` (accordion, badge, button, card, carousel, input, label, select, separator, sheet, sonner) | Would need an optional `--shadcn` template variant (radix-ui, cva, components.json) |

Suggested path: add an opt-in `template-shadcn` variant, then extract `faq`, `how-it-works` and `tiers` as config-driven sections.
