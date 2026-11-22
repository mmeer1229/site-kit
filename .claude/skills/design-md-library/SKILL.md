---
name: design-md-library
description: 84 ready-made DESIGN.md design-system analyses (colors, type, spacing, components) of well-known sites such as Stripe, Vercel, Linear, Apple and Ferrari. Use when the user wants a site "styled like" a brand, needs design direction or tokens to start a new theme, or asks for design references.
---

# DESIGN.md library

Source: https://github.com/VoltAgent/awesome-design-md (MIT, see `LICENSE`). Each `references/<brand>/DESIGN.md` is an AI-written analysis of that site's design language: YAML tokens (colors, type, spacing) followed by prose on layout and components.

## Use

1. List `references/` and pick the 1-3 brands closest to the brief. Don't read them all.
2. Read the chosen `DESIGN.md` files.
3. Borrow the *principles* (palette logic, type scale, density, component feel) and map them onto the kit's theme tokens in `themes/<name>/`. Do not copy a brand's name, logo, wordmark or copy into a client site.
4. Brand copy still goes through `config/site.ts`.
