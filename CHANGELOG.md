# Changelog

All notable changes to the URBS Design System. Follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

The site lives at [urbs-design-system.vercel.app](https://urbs-design-system.vercel.app).

## [Unreleased]

### Changed

- The docs now call the kiosk what it is: a working prototype, never
  installed. "Production" and "shipped" are gone from the pages and guides.
- Numpad demo follows the prototype: each row charges only what is missing
  for that many trips, with the R$ 5,90 fare, the column headers and the
  "Other amount" label.
- Iconography lists the 15 glyphs the prototype uses. Added `receipt`,
  `rotate-right` and `xmark`; removed six that no screen uses.

### Fixed

- Brand green on white rounds to 2.06:1 (axe cuts it to 2.05), and it is
  used on text: the
  main buttons and the balance. The methodology page said it was not.
- Layouts: scaling is `Math.max`, and the kiosk asks for the card after
  30 seconds without a touch.

## [2.0.0-beta.1] — 2026-05-01

Polish phase complete. Cross-page fidelity sweep across every component
preview, kiosk-truth alignment with the totem source, full Translucent
Tints token family exposed to Tailwind, and METHODOLOGY extended with
the Semantic-Alpha Rule, the interactive-demo pattern, and a new
section on cross-page audit cycles. Audit Health Score reaches 20/20
and the SHIP-CHECKLIST run is green at every auto-verifiable item.

### Added

- `METHODOLOGY.md` at the repo root — eight principles behind the DS:
  source-of-truth hierarchy, kiosk-truth, three-layer tokens (with the
  Semantic-Alpha Rule sub-rule), component API surface (with the
  interactive-demo pattern), three-surface documentation, build-time
  constraints, minimum-viable scope, and cross-page fidelity audits.
  Each section carries a worked example from the codebase. (#21)
- `SHIP-CHECKLIST.md` at the repo root — reusable release gate covering
  build, accessibility, content integrity, visual QA, release mechanics,
  and portfolio polish.
- Interactive Card demo (`InteractiveCardDemo.astro`) — radiogroup with
  click + arrow-key navigation, full WAI-ARIA contract mirroring
  `urbs-totem/src/screens/PaymentMethod.tsx`. (#10)
- Interactive Numpad demo (`InteractiveNumpadDemo.astro`) — preset rows
  as a radiogroup + 3×4 keypad with auto-custom-mode; mirrors
  `ValueSelection.tsx` behaviour 1:1. Sr-only `aria-live` announces the
  running value. Press effect on every key for tactile feedback. (#12)
- Translucent Tints family exposed in Tailwind `@theme inline` — 25
  tokens across `success-*`, `accent-*`, `on-dark-*`, `error-*`,
  `warning-*`. Components now consume by intent
  (`bg-success-tint-soft`, `text-on-dark-text-strong`) instead of
  composing inline rgba. (#14)

### Changed

- `README.md` rewritten as portfolio entry page. Drops the outdated
  `main` / `v2` branching section, adds live URL + Lighthouse scores,
  reading-order links to `METHODOLOGY.md` / `ACCESSIBILITY.md` /
  `CHANGELOG.md`, and an accurate repo structure reflecting the current
  single-page architecture (`shell/`, `docs/`, `kiosk/`, `preview/`,
  `icons/` split).
- `Card.astro` is state-driven via `data-card-state` on the root.
  Chrome (border, shadow, tile bg, check badge, icon glyph color) flips
  via Tailwind data-* modifiers. SSR output unchanged for both
  variants. (#10)
- `BalancePill.astro`, kiosk `Button.astro`, `LanguageButton.astro`
  consume `--color-on-dark-*` tokens directly instead of inline
  `white/X` Tailwind alpha modifiers. Same RGB values as production
  (TopBar.tsx:97-100, 150-151), now token-driven. (#19)
- `iconography.astro` dark-stage cards consume
  `bg-on-dark-surface-faint` / `border-on-dark-border` instead of
  inline alphas — values shift slightly (4% → 6%, 10% → 15%) to align
  with the on-dark scale. (#20)
- `globals.css ::selection` consumes `--color-success-tint-medium`
  (sentinel) instead of inline rgba. (#20)

### Fixed

- Cards preview stacks vertically on mobile (`<sm`) so each surface
  has breathing room — affected `/components/cards`. (#9)
- Transactions Feed preview was rendering teal-accented borders over a
  near-invisible `bg-dark-panel/8` surface; now matches production's
  `BanknoteDeposit.tsx` exactly — white-tint surface
  (`--color-on-dark-surface-strong`), on-dark border, `KioskIcon
  circle-check`, and pt-BR comma currency. (#15)
- Processing preview's spinner consumed `text-accent-text` (the
  AA-shifted teal for prose); production
  (`Processing.tsx:158`) uses `var(--color-accent)` (kiosk teal
  #00B4AE). Aligned per `tokens.css:89-91` rationale. (#16)
- Currency drift across all BalancePill values, lede prose, JSDoc, and
  usage snippets: `R$ 50.00` → `R$ 50,00` (pt-BR comma, matches
  `formatCurrency()` output). (#16, #18)
- BalancePill dark surface had `backdrop-blur-sm` that production never
  renders — removed for fidelity. (#19)
- Numpad demo `text-white/70` consumed inline alpha modifier; now
  `text-on-dark-text-strong`. Same value, token-driven. (#14)
- Card.astro inline `rgba(46,206,120,0.12)` and
  `rgba(46,206,120,0.35)` replaced with `var(--color-success-tint-soft)`
  and `var(--color-success-tint-strong)`. (#14)
- Specs-row drift on the Transactions Feed page (claimed 6%/15% while
  markup rendered /8 and undefined accent alphas) — specs row now
  references the actual on-dark-* tokens being rendered. (#15)

### Removed

- `@astrojs/mdx` dependency and integration. The site had no `.mdx`
  pages — all docs content lives in `index.astro` — so the dep was
  inventory, not infrastructure. Will be reintroduced when an MDX page
  actually ships.
- `backdrop-blur-sm` from BalancePill dark surface — production
  TopBar.tsx:148-152 renders the pill on a transparent TopBar over the
  dark-overlay multiply, no blur in source. (#19)

## [2.0.0-alpha.4] — 2026-04-22

Kiosk fidelity pass — component API stabilised around real production
screens and full dark-mode accessibility audit.

### Added

- New `height` prop on `Card` (`number | 'auto'`), used by the
  PaymentMethod case to pin two cards side-by-side at 260 px.
- `Delete border` and `Preset default BG` rows in the Numpad preview specs
  footer, making the full set of tokens copy-pasteable.
- Two new WCAG exception categories in `ACCESSIBILITY.md` — Onboarding hint
  (`rgba(255,255,255,0.40)`) and selected preset price (primary on tinted
  green), both shipped as deliberate kiosk-truth tradeoffs with rationale.
- "What we fixed" row for the ExitRemoveCard countdown bump.

### Changed

- **Breaking — `Card` API:** removed the `size` prop; consumers now pass
  `height` instead. Previews consolidated from a two-preview layout
  (`default` + `aligned`) into a single `PaymentMethod` preview that mirrors
  production 1:1.
- Numpad + ticket preset preview rewritten to match `ValueSelection.tsx` rgba
  fills exactly: key bg `rgba(28,42,58,0.85)` (was `white/6`), key border
  `rgba(255,255,255,0.15)` (was `white/8`), selected preset
  `rgba(46,206,120,0.25)` / `0.5` (was `0.15` / `0.4`), delete key
  `rgba(229,72,77,0.7)` / `0.85` with white glyph (was outline-only
  `text-error`). Custom row gains its default-state visual (shared bg/border
  with presets, text `white/75`).

### Fixed

- **Totem (cross-repo) — `ExitRemoveCard` countdown:** bumped from
  `rgba(255,255,255,0.35)` (3.10:1 — fails AA) to `rgba(255,255,255,0.55)`
  (5.46:1). Informative copy earns the same tier as the subtitle above.

## [2.0.0-alpha.3] — 2026-04-22

Mobile ergonomics and WCAG 2.1 AA colour contrast. Lighthouse mobile:
Perf 100 · A11y 97 · BP 100 · SEO 100.

### Added

- `noStageReset` prop on `ComponentPreview` so token catalogs (Spacing,
  Elevation) can opt out of the kiosk-truth CSS-variable reset.
- `--color-accent-text` token (teal-700, 6.36:1 on white) for brand-tinted
  prose where the vibrant teal would fail AA.
- `--primitive-slate-550` token (5.08:1 on white) replacing slate-400 in
  `--color-text-muted`.
- `ACCESSIBILITY.md` at the repo root — audits, fixes, and the four
  kiosk-truth exception categories with rationale.

### Changed

- `--color-text-secondary` shifted from slate-500 (4.33:1) to slate-600
  (5.68:1) with a `[data-preview-stage]` reset back to slate-500 inside
  kiosk-truth stages.
- Sidebar active state unified around the accent family; group headers and
  PropsTable type cells use `text-accent-text`.
- LanguageButton `aria-label` now includes the visible "PT" / "EN" / "ES"
  label (WCAG 2.5.3 Label in Name).
- Closed mobile drawer toggles `inert` to block focus and assistive tech
  (fixes axe `aria-hidden-focus`).

### Fixed

- Mobile touch targets raised to ≥44 px (WCAG 2.5.5): preview tabs, CodeBlock
  Copy, drawer nav links, header controls, logo anchor, hamburger.
- CodeBlock top padding (`pt-14`) prevents the Copy button from overlapping
  the first line of code.

## [2.0.0-alpha.2] — 2026-04-21

ComponentPreview primitive and kiosk components factored out. Token Export
page becomes self-generating.

### Added

- `ComponentPreview` + `PreviewSpec` primitives — every component section now
  renders inside a consistent stage with a flat specs footer and optional
  Light/Dark toggle.
- `KioskIcon` with 18 FontAwesome Solid glyphs ported from the totem app.
- Reusable kiosk components: `Button`, `CTAButton`, `BalancePill`,
  `LanguageButton`, `Card`.
- `PropsTable` below each component section, seeded from
  `src/lib/component-props.ts`.
- Usage snippets block (copyable) below CTAButton, KioskButton, BalancePill,
  LanguageButton previews.
- Token Export auto-generates from `tokens.css` at build time via Vite `?raw`
  import; adds a Copy button per code block.
- `btn-height` scale exposed as tokens (44 / 52 / 60).

### Changed

- Numpad and TransactionFeed sections migrated onto `ComponentPreview`
  (consistent framing across all 16 sections).
- Topbar preview aligned to the app source of truth (real i18n labels,
  responsive mobile fit).
- Unified dark-mode brand palette around aqua; success green unchanged.
- Swept ~140 hard-coded hex values to semantic tokens across the site.
- `KioskIconName` union type flattened to unblock the Vercel esbuild parser.

### Fixed

- Preview stages frozen to the light theme when the site is in dark mode, so
  kiosk-truth stages don't invert alongside the docs chrome.
- Mobile overflow + section badges (`shrink-0 whitespace-nowrap`) on narrow
  viewports.

## [2.0.0-alpha.1] — 2026-04-20

Astro rebuild starts. Docs site leaves static HTML behind and moves to Astro
5 + Tailwind 3 + MDX with a three-layer token architecture
(primitive → semantic → component).

### Added

- Astro 5 project scaffold with MDX integration.
- `AppShell` v2 with responsive nav and light/dark theme toggle.
- Full port of v1 content into Astro pages.
- `.gitattributes` for consistent line endings across platforms.

### Changed

- Source-of-truth direction formalised: the app's `.tsx` files are canonical,
  the DS docs and Figma mirror them. The Processing section was the first
  section refactored under this rule.
- Light mode is the default — `prefers-color-scheme` is intentionally
  ignored, because the kiosk itself has no dark mode.
- DS shell content (nav, toggle `aria-label` / `title`) translated to
  English, establishing the docs-in-English / kiosk-in-PT convention.

## [1.0.1] — 2026-04-17

Polish pass on the original HTML DS before the Astro rewrite.

### Fixed

- Local SVG logos + flags (no external CDN).
- Code blocks get a proper dark background.
- Numpad preview spans full container width.
- Various extraneous decorative elements removed.

## [1.0.0] — 2026-04-16

Initial release — single-page static HTML design system covering tokens,
the 11 kiosk screens, and PT/EN/ES i18n. Repository bootstrap.

### Added

- `README.md` and the first cut of the Design System (`v1.0`).

<!-- Version compare links live in the private working repository, where
     the release tags exist. This public snapshot keeps the headings as
     plain text. -->
