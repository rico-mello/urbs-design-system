# Process & decisions

Internal docs about *how* the URBS Design System was built. The product
itself is documented in the repo root (see [`../METHODOLOGY.md`](../METHODOLOGY.md),
[`../CHANGELOG.md`](../CHANGELOG.md), [`../ACCESSIBILITY.md`](../ACCESSIBILITY.md)).
This folder is the **process layer** — audits, debug reports, lessons, plans.

Why public: the way the work was done is part of the portfolio. Readers
get to see the trade-offs, the debt acknowledged, and the lessons learned
in one place.

Session-by-session working briefs are drafting documents and stay in the
private working repository; what is published here are the durable
artifacts they produced.

---

## Reading order

If you're a curious reader picking this project up, read in this order:

1. **[lessons-learned.md](./lessons-learned.md)** — patterns + anti-patterns
   accumulated across sessions. Has a §9 dedicated to View Transitions and
   cross-document navigation (Astro 5).
2. **[plano-master.md](./plano-master.md)** — the original 5-stage plan.
3. **Most recent audit** in [`audits/`](./audits/) — known debt and shipping
   blockers.

---

## Contents

### Top level

| File | Purpose |
|---|---|
| [`lessons-learned.md`](./lessons-learned.md) | Patterns, anti-patterns, trade-offs framework. |
| [`plano-master.md`](./plano-master.md) | Original 5-stage roadmap (Critique → Figma → DS code → Prototype → Case study). |

### Audits ([`audits/`](./audits/))

Senior-level passes against the codebase + design.

| File | Scope |
|---|---|
| [`2026-04-15-design-critique.md`](./audits/2026-04-15-design-critique.md) | Heuristic + visual critique (Stage 1 of `plano-master`) |
| [`2026-04-22-code-review.md`](./audits/2026-04-22-code-review.md) | 12 issues catalogued + 3-wave migration plan |
| [`2026-04-28-code-review-followup.md`](./audits/2026-04-28-code-review-followup.md) | Status of the 12 issues — 9 resolved, 2 deferred, 1 accepted as mock |

### Debug reports ([`debug-reports/`](./debug-reports/))

Incident-style notes from sessions where something broke and needed
diagnosis.

| File | Session |
|---|---|
| [`2026-04-15-sessao-1.md`](./debug-reports/2026-04-15-sessao-1.md) | Build failure during scaffolding |
| [`2026-04-16-sessao-4.md`](./debug-reports/2026-04-16-sessao-4.md) | Layout overflow on viewport scaling |

---

## Maintenance rules

- **`lessons-learned.md` is the only living document** — sections grow
  whenever a pattern repeats ≥2× or an anti-pattern bites twice.
- **Audits and debug reports are append-only** — date in the filename,
  never edited after the session that produced them. They're snapshots, not
  living docs.
- **`plano-master.md` is also append-only** — if scope changes, mark old
  stages as superseded; don't rewrite history.

---

## Why under `design-system/` (not a separate repo)

The DS repo is the canonical workspace for this project. Putting `process/`
inside it means:

- Versioning comes for free (no separate `urbs-meta` repo to manage)
- One clone has everything
- GitHub backup is automatic
- Readers see the work + the process in one click

Trade-off: meta-docs and product-docs cohabit. Acceptable for a solo
project. If the project grows past one author, consider splitting into
`urbs-meta` then.
