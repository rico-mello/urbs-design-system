# URBS Design System

Design system for the **URBS Card Recharge Totem** — tokens, components,
and documentation for a self-service kiosk that recharges transport cards
on the bus network of Curitiba, Brazil.

**Live:** [urbs-ds.ricomello.design](https://urbs-ds.ricomello.design)

Companion to the working prototype at
[urbs-card-recharge-totem.vercel.app](https://urbs-card-recharge-totem.vercel.app).

> Portfolio project. Never installed, and not official URBS property.

> **About this repository.** This is the curated public snapshot of the
> working repo: full source, docs, and the process layer (audits, debug
> reports, lessons learned). Day-to-day development — session-based PRs
> and working briefs — happens in a private working repository.

## What this is

A design system built against a specific, working product. Every
component on the docs site corresponds to a component the prototype
actually has — same dimensions, same tokens, same interaction states. The site
uses the app's real source code as the canonical reference, so when the
kiosk changes, the docs follow.

The system is engineered around three ideas:

- **Source-of-truth hierarchy.** The `.tsx` files in the totem repo are
  canonical. The docs site and Figma mirror them. When they disagree, the
  app wins.
- **Kiosk-truth.** Preview stages render components on the real kiosk
  surfaces (`#FFFFFF` / `#1C2A3A`), not the docs chrome. This holds even
  when it forces a documented WCAG exception — the alternative breaks the
  1:1 contract with the prototype.
- **Three-layer tokens.** `primitive → semantic → component`. Components
  only ever consume the component layer, so a brand refresh is a
  semantic-layer edit, not a sweep across files.

The reasoning behind each decision is written up in
[`METHODOLOGY.md`](./METHODOLOGY.md).

## Reading order

- [**METHODOLOGY.md**](./METHODOLOGY.md) — the eight principles behind the
  system, each with a worked example from the codebase.
- [**ACCESSIBILITY.md**](./ACCESSIBILITY.md) — full WCAG 2.1 AA audit,
  every fix made, and the kiosk-truth exceptions with
  rationale and contrast ratios.
- [**CHANGELOG.md**](./CHANGELOG.md) — release history, semver-tagged,
  from `1.0.0` (v1 HTML DS) through the current alpha.
- [**process/**](./process/) — internal docs about *how* the system was
  built: session briefs, audits, debug reports, lessons learned. The
  process layer of the portfolio.

## Stack

- [Astro 5](https://astro.build) — static-first, zero-JS by default. Uses
  the `<ClientRouter />` for cross-document view transitions.
- [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite` — token
  mapping lives in `@theme inline { ... }` inside `src/styles/globals.css`
  (no `tailwind.config`).
- [Outfit](https://fonts.google.com/specimen/Outfit) — self-hosted
  variable font (latin subset, woff2). No external font request.
- TypeScript (strict).

Deployed on Vercel.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/
```

## Repository structure

```
src/
  components/
    shell/          — site chrome (AppShell, Sidebar, TopBar, drawer, theme toggle)
    docs/           — doc primitives (CodeBlock, PropsTable, PageHeader)
    kiosk/          — kiosk components (Button, CTAButton, Card, BalancePill, LanguageButton)
    preview/        — ComponentPreview + PreviewSpec primitives
    icons/          — KioskIcon (FontAwesome Solid glyphs) + doc UI icons
  layouts/          — BaseLayout + DocsLayout
  lib/              — component props, token metadata, usage snippets, foundation data
  config/nav.ts     — multi-page route map (source for Sidebar + MobileDrawer)
  pages/
    index.astro              — landing (hero + 3 nav cards)
    foundations/{6 routes}   — colors, typography, spacing, radius, shadows, iconography
    components/{8 routes}    — buttons, topbar, balance-pill, cards, numpad, processing,
                               transactions, language
    resources/{4 routes}     — layouts, tokens, methodology, changelog
  styles/           — tokens.css (three-layer tokens) + globals.css (Tailwind v4 @theme)
scripts/
  sync-tokens.ps1   — copies tokens.css to ../urbs-totem/src/ (idempotent, SHA256-checked)
public/
  fonts/outfit/     — self-hosted variable font
  logos/ + flags/   — URBS brand assets
```

19 routes total. Cross-document navigation via Astro view transitions —
see `process/lessons-learned.md §9` for the implementation patterns.

## Author

Rico Mello — design + engineering. [ricomello.design](https://ricomello.design)

For strategic context and the full design narrative:
[ricomello.design/case-05-urbs-totem](https://ricomello.design/case-05-urbs-totem).

Not affiliated with URBS (Urbanização de Curitiba) or the municipality of
Curitiba.
