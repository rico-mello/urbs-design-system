# Ship Checklist — URBS Design System

Reusable release gate. Run this top-to-bottom before cutting any new
version tag. Each section is a pass/fail; failures block release until
they resolve or move to a documented exception in `ACCESSIBILITY.md` or
the next release's `[Unreleased]` block.

The checklist is deliberately short and local-only — a portfolio project
does not need CI infrastructure to be well-shipped. Discipline on these
twelve items is enough.

## 1. Build & typecheck

- [ ] `npm install` completes cleanly on a fresh clone (no postinstall
  errors, no peer-dep warnings that didn't exist on last release).
- [ ] `npm run build` succeeds. Output lands in `dist/` and the site
  renders when served via `npm run preview`.
- [ ] `npx astro check` passes with zero errors (TypeScript strict is
  on; warnings are acceptable but should be noted in the release PR).

## 2. Accessibility & performance

- [ ] Lighthouse mobile (via `/lighthouse-run/run.mjs`) scores Perf ≥ 95,
  A11y ≥ 95, BP 100, SEO 100. Drops below these need a line in the
  release notes.
- [ ] Every residual color-contrast failure from Lighthouse falls into
  one of the four documented categories in `ACCESSIBILITY.md`. Any new
  failure is either fixed or added as a new exception with rationale.
- [ ] All interactive elements on mobile measure ≥44×44 px (spot-check
  via DevTools device emulation at 360×800).

## 3. Content integrity

- [ ] Every internal link in `README.md`, `METHODOLOGY.md`,
  `ACCESSIBILITY.md`, and `CHANGELOG.md` resolves to an existing file.
- [ ] Every path in `src/config/nav.ts` resolves to an existing route
  under `src/pages/` (multi-route architecture). Anchor-only
  items (`/#layouts`, `/#token-export`) match `<section id="…">` blocks
  in `src/pages/index.astro`.
- [ ] Repo structure block in `README.md` reflects the actual tree —
  no directories listed that don't exist, no real directories missing.
- [ ] Stack section in `README.md` lists only dependencies the site
  actually consumes. No aspirational items.

## 4. Visual QA

- [ ] Spot-check each `ComponentPreview` stage in both light and dark
  docs themes (currently 24 stages across 8 component pages, 6 foundations,
  and 4 resources — count auto-checkable via
  `grep -c "<ComponentPreview" src/pages/**/*.astro`). Preview stages
  stay on their kiosk surface regardless of docs theme.
- [ ] Every `ComponentPreview` with a Props table has an entry per
  documented prop in `src/lib/component-props.ts`.
- [ ] Every copy-paste snippet in `src/lib/usage-snippets.ts` compiles
  if pasted into a fresh `.astro` file.
- [ ] Mobile ≤ 390 px: sidebar drawer opens, closes, traps focus, and
  every nav link navigates to the correct route (anchor items scroll
  to their section).

## 5. Release mechanics

- [ ] `package.json` `version` field matches the release being cut.
- [ ] `package-lock.json` top-level `version` matches `package.json`.
- [ ] `CHANGELOG.md` has a dated entry for the release. `[Unreleased]`
  block is either emptied or refocused on the next version's work.
- [ ] Compare link footers in `CHANGELOG.md` are updated — the new
  release has its own line, and `[Unreleased]` compares `…vX.Y.Z...HEAD`.
- [ ] Git tag `vX.Y.Z` annotated with a one-line summary, pushed to
  origin alongside the release commit.
- [ ] Vercel deployment for the release commit is green on the
  production alias (`urbs-design-system.vercel.app`).

## 6. Portfolio polish

- [ ] README hero answers "what is this?" in under 5 lines — no
  scrolling to understand the product.
- [ ] Reading-order section links resolve and the three referenced
  docs are themselves current.
- [ ] Screenshot / Lighthouse number / stack badge (if present) reflect
  the release being shipped, not the previous one.
- [ ] No TODOs, `XXX`, or `WIP` markers left in any shipping file.

## Running the checklist

There is no script for this. The checklist is short enough to run
manually in under 20 minutes. If this ever stops being true, the fix is
to trim the checklist, not to automate it — the cost of keeping
automation honest on a single-product DS is higher than the cost of a
manual pass.

For checklist items that reference other docs, the canonical pointers
are:

- `ACCESSIBILITY.md` — accepted contrast exceptions, audit tooling, fix
  history.
- `METHODOLOGY.md` — why the rules in sections 3 and 6 exist.
- `CHANGELOG.md` — the `[Unreleased]` block is the working draft of the
  next release's notes.
