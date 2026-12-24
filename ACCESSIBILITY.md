# Accessibility — URBS Design System

WCAG 2.1 AA is the target. This document tracks the audits we run, the fixes we
made, and the deliberate exceptions we made. Every exception is a
**kiosk-truth** tradeoff: the DS site mirrors the real totem UI 1:1, and the
brand palette was locked before the docs site existed.

Latest audits: axe on 23 pages, EN and PT (2026-12-24), where only the
exceptions below remain; Lighthouse mobile (2026-04-22) — **Perf 100 · A11y 97 · BP 100 · SEO 100**.

## What we fixed

| Area | Before | After | Rationale |
|---|---|---|---|
| Drawer focus trap | `aria-hidden` + focusable children → 5 node failures | `inert` toggles with drawer state | WCAG 4.1.2, axe `aria-hidden-focus` |
| Language button name | `aria-label="Português"` (not matching visible "PT") | `aria-label="PT Português"` | WCAG 2.5.3 Label in Name |
| Docs body text | `--color-text-secondary` = slate-500 (4.33:1) | slate-600 on `:root` (5.68:1) with preview-stage reset back to slate-500 for kiosk-truth | WCAG 1.4.3 |
| Docs meta text | `--color-text-muted` = slate-400 (2.36:1) | new `--primitive-slate-550` (5.08:1) with preview-stage reset to slate-400 | WCAG 1.4.3 |
| Brand teal in prose | `text-accent` = teal-500 (2.57:1) | new `--color-accent-text` = teal-700 (6.36:1) | WCAG 1.4.3 |
| Token showcase pills | `text-primary-dark` / `text-error` in pastel bg (2.7–3.5:1) | `text-fg` (navy-900) with `dark:text-*` for dark mode | WCAG 1.4.3 |
| Token catalog captions | `text-fg-muted` inside `[data-preview-stage]` (4.33:1) | `noStageReset` prop on `ComponentPreview` opts Spacing/Elevation out of kiosk-truth reset | WCAG 1.4.3 |
| Touch targets | Icon tabs 25px, CodeBlock Copy 27px, header controls 40px, hamburger 40px, logo anchor 32px | All ≥44px on mobile via `min-h-[44px]` or `h-11 w-11` | WCAG 2.5.5 |
| ExitRemoveCard countdown | `rgba(255,255,255,0.35)` on navy (3.10:1) | `rgba(255,255,255,0.55)` (5.46:1) — same tier as the subtitle above. The countdown was removed in December 2026: the screen now waits until the card is out | WCAG 1.4.3 |
| Low balance text (Dec 2026) | red-500 on white (3.91:1) | new `--color-error-text` = red-600 (5.29:1). Icons and the 72 px balance keep red-500 | WCAG 1.4.3 |
| Cash warning (Dec 2026) | 13 px amber on pale amber (1.91:1) | `--color-text` (navy-900). The icon stays amber | WCAG 1.4.3 |
| Processing steps (Dec 2026) | Done label green on pale green (1.99:1); pending row at 40% opacity | Done label navy-900, with the green check; pending label slate-500 at full opacity | WCAG 1.4.3 |
| Docs site (Dec 2026) | "Required" tag amber on pale amber (1.88:1); code samples could not be scrolled with the keyboard | Tag in `text-fg`; code samples take focus and have a name | WCAG 1.4.3, 2.1.1 |

## Deliberate exceptions

All residual color-contrast failures live inside `ComponentPreview` stages
that reproduce the real kiosk verbatim. Changing them on the docs site would
break the 1:1 fidelity contract; changing them on the kiosk would override a
product-level brand decision. Lighthouse typically reports 5–8 instances per
run, varying by which previews it captured first, but they all fall into the
categories below.

### Primary filled CTA — `bg-primary` + `text-white`

- Computed contrast: **2.06:1**
- Colors: `#2ECE78` (URBS green-400) + `#FFFFFF`
- Affected: all `variant="primary"` buttons across size tokens (sm/md/lg) in
  the Button preview.
- Why we keep it anyway:
  - `#2ECE78` is the URBS brand green, locked at the product level (not a DS
    decision). The prototype uses it across all primary CTAs.
  - Kiosk UX mitigates the contrast miss: fixed 1920×1080 viewport, ~0.5 m
    viewing distance, buttons are 52–60 px tall with ≥16 px bold text, and they
    are the only filled-green surfaces on screen — there is no ambiguity about
    what is interactive.
  - Darkening to `#25A862` (green-600) still fails at 3.11:1. Passing 4.5:1
    would require `~#0A6A32`, which is outside the brand identity.

### Balance display — `text-success` + white stage

- Computed contrast: **2.06:1**
- Colors: `#2ECE78` (URBS green-400) + `#FFFFFF`
- Affected: the "R$ 50,00" / balance-amount element in the Card preview, and
  the amount to insert on the cash screen (40 px bold, 1.91:1 on grey). The
  same green is used for the smaller amounts: balance and tickets after the
  top-up, tickets available, and the notes already inserted. Lighthouse and axe
  skip most of them, because they sit on a photo or a translucent panel.
- Why we keep it anyway: same green as primary. Semantically it is "success /
  positive value"; visually it has to match the primary brand green so that
  the CTA and the remaining balance feel part of one system.

### Teal active state — LanguageButton active

- Computed contrast: **2.57:1**
- Colors: `#FFFFFF` + `#00B4AE` (URBS teal-500 aka `--color-accent`)
- Affected: the currently-selected PT/EN/ES button in the TopBar preview.
- Why we keep it anyway: the teal fill is the accent/active contract across
  the whole kiosk. The inactive buttons use slate on white (AA-safe); only
  the selected state uses the brand teal, which intentionally stands out.
  Shifting the teal to teal-700 (`#006F6B`) would pass 6.36:1 but kills the
  vibrancy of the active state.

### Onboarding hint — `rgba(255,255,255,0.40)` on navy

- Computed contrast: **3.60:1**
- Colors: `#1C2A3A` (dark panel) + white @ 40% alpha
- Affected: the single-line hint ("Aproxime o cartão do leitor" etc.) below
  the animated card SVG on the Onboarding screen.
- Why we keep it anyway: the hint is intentionally de-emphasised — it repeats
  what the animation already demonstrates visually. The CTA above it is 32 px
  bold white (14.5:1), which is the primary instruction. Bumping the hint to
  0.55 would flatten the visual hierarchy and compete with the CTA. Text is
  14 px, so at 3.60:1 it still clears AA large (3:1) for bold fallbacks, and
  the copy is redundant with motion cues for users who miss it.

### Ticket preset selected — `primary` on tinted-green row

- Computed contrast: **4.25:1**
- Colors: `#2ECE78` (URBS green-400) on `rgba(46,206,120,0.25)` over navy →
  effective bg `#215349`.
- Affected: the selected preset's price label (e.g. "R$ 23.50") on the
  ValueSelection right panel.
- Why we keep it anyway: misses AA normal by 0.25 at 15 px bold. Using the
  brand green for the selected state is a deliberate signal — it echoes the
  CTA colour and makes the selection state read at kiosk distance. The
  unselected price (`rgba(255,255,255,0.7)`) already passes 7.88:1, so the
  selected state is the only row where green-on-tinted-green appears. Shifting
  to `#5EDB8F` (green-300) would pass 4.5:1 but breaks the "brand green is
  the selection signal" contract used on every CTA.

### Ghost / secondary text — `text-fg-muted` inside kiosk-truth

- Computed contrast: **4.33:1**
- Colors: `#6B7B8D` (slate-500) + `#FFFFFF`
- Affected: secondary-button labels, TopBar `KIOSK` label, other meta text
  inside preview stages. The docs site itself uses slate-600 (AA 5.68:1)
  everywhere else.
- Why we keep it anyway: the kiosk uses slate-500 for secondary text. Inside
  preview stages, `[data-preview-stage]` resets `--color-text-secondary` back
  to slate-500 to match the prototype. `4.33:1` misses 4.5:1 by a hair; AAA is
  7:1. Real kiosk distance and text size (≥15 px) make this readable in
  context.

### Low balance on the dark pill — `text-error` on navy

- Computed contrast: **3.72:1** (red-500 on `#1C2A3A`)
- Affected: the value in the dark version of the Balance Pill, 18 px bold.
- Why we keep it anyway: the dark version is documented, but no screen uses it.
  At the real size (22 px bold) it clears AA for large text (3:1), and the
  "Low balance" label next to it is white at 70%.

### Recommendations for the next product iteration

- If the brand revisits the palette, prefer a darker accent green (or switch
  primary CTAs to navy fill + green outline/indicator) to clear 4.5:1.
- Shift secondary text to slate-600 across the product. The DS site will
  follow automatically and the kiosk-truth reset can be removed for
  `--color-text-secondary`.

## How we verify

- Lighthouse mobile via `chrome-launcher` + Puppeteer-bundled Chromium
  (local runner scripts, kept outside this repo).
- axe-core 4.10.2 on the live site: 23 pages of this site and 15 screens of the
  prototype. Every failure is compared with the exceptions above.
- Touch targets verified by injecting a 360×800 iframe and measuring via
  `getBoundingClientRect` on each interactive node.

## Re-running the audit

```bash
npx lighthouse https://urbs-design-system.vercel.app --view
# mobile emulation is the Lighthouse default; the scores above were
# produced against it. Add --preset=desktop for a desktop pass.
```
