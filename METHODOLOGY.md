# Methodology — URBS Design System

This document explains the thinking behind the system — the rules that
drive decisions when a token, component, or preview lands somewhere
ambiguous. It is not a tutorial on how to add components; that is captured
in the JSDoc of each component and the Props tables on the site.

The goal is durability. A pattern that can survive a brand refresh, a
screen rewrite, or a contributor who joined last week is worth more than a
pattern that is elegant on paper. Every rule below was chosen with that
bar in mind, and every rule has a worked example from the repo so a reader
can see it land.

## 1. Source-of-truth hierarchy

When artefacts disagree, the order is fixed:

```
1.  App real (.tsx in urbs-totem)       ← canonical
2.  Design System site (this repo)      ← mirrors #1
3.  Figma / external docs               ← mirrors #1 and #2
```

The reason is simple. The kiosk is what the user touches. Everything else
serves the kiosk, so the kiosk wins every disagreement. If the DS shows a
card at 260 px and `PaymentMethod.tsx` draws it at 272 px, the DS is
wrong, not the app. The DS moves.

This direction is enforced at review time, not at build time. A tight
build-time contract would require a schema layer between the two repos,
which is overkill for a single-product DS. A convention plus a diff review
costs less and catches the same class of drift.

The `Card` component is the most recent example. An earlier revision
exposed a `size` prop (`'sm' | 'md'`) that the DS invented to show
multiple variants in a single preview. The app does not use `size`; it
pins the card to 260 px via inline style. The DS prop was documentation
fiction. It was dropped, replaced with `height?: number | 'auto'`, and the
preview was reshaped to show the real case (two cards side by side
at 260 px). The DS now documents what the prototype has, not what the DS
can configure.

## 2. Kiosk-truth

The preview stage inside `ComponentPreview` always uses the real kiosk
surface (`#FFFFFF` for light, `#1C2A3A` for the navy dark panel), not the
docs chrome. This rule trumps docs-site aesthetics. If the docs site is in
dark mode, the light kiosk preview stays on white — inverting it would
make the preview stop matching the kiosk.

The same rule applies to typography tokens. The kiosk uses slate-500 for
secondary text (4.33:1 on white, below AA 4.5:1). The docs site uses
slate-600 (5.68:1, above AA). Inside a preview stage, the
`[data-preview-stage]` selector resets `--color-text-secondary` back to
slate-500 so the preview mirrors the prototype. Outside the stage — in the
navigation, prose, and controls of the docs site — AA is non-negotiable.

Kiosk-truth creates a narrow set of documented accessibility exceptions.
They are listed in full in `ACCESSIBILITY.md` with the contrast ratio,
the colours involved, and the reason each one stays anyway. The short
version is: brand green is the product's CTA colour, selected states use
brand green, and the brand was locked at product level before the docs
site existed. Changing the brand to pass 4.5:1 would override a product
decision; changing only the DS would break the 1:1 contract with the
kiosk. Both paths are worse than documenting the exception.

## 3. Three-layer token architecture

Tokens move through three layers, and components only ever consume the
third.

```
primitive  →  --primitive-slate-550: #5E6F81;
semantic   →  --color-text-muted: var(--primitive-slate-550);
component  →  color: var(--color-text-muted);    /* components consume here */
```

The split exists to keep the blast radius of a palette change small. A
new shade arrives as a primitive and affects nothing in runtime. Wiring
the primitive into a semantic token affects everything consuming that
semantic, deliberately. Components never hard-code hex values, so a brand
refresh is a semantic-layer edit, not a sweep across dozens of files.

A recent example: the brand teal `#00B4AE` fails AA on white (2.57:1), so
prose text could not use it. A new token `--color-accent-text` was added,
pointing to teal-700 (6.36:1 on white), and was wired into sidebar group
headers and PropsTable type cells. The vibrant teal still appears inside
kiosk previews — the token catalog uses `--color-accent` there — so the
brand identity is preserved where the kiosk uses it, and AA is met where
the docs site needs it.

The intent rule is worth internalising. When introducing a token, ask
what role it plays. "Slate 550" is a primitive — it describes a colour,
not a use. "Muted text" is a semantic — it describes intent. If the
answer to the role question is a colour name, the token goes in the
primitive layer. If it is an intent, it goes in the semantic layer.
Components always consume semantic.

### The Semantic-Alpha Rule

A second-order consequence of the three-layer architecture: every
translucent value carries the same scrutiny as every solid colour. An
inline `rgba(46, 206, 120, 0.12)` in a component body is a token bypass —
the same expression, written as `var(--color-success-tint-soft)`, names
the intent (a soft success tint) and survives a brand calibration that
shifts 12% to 14%.

Tokens for translucent tints live in `tokens.css` under named families:
`success-*` (brand green at progressive intensities), `accent-*` (brand
teal), `on-dark-*` (white tints over dark surfaces), plus `error-*` and
`warning-*`. Each family expresses hierarchy by intent (`bg-faint`,
`tint-soft`, `border-faint`, `tint-medium`, `border`, `tint-strong`),
not by alpha number. Sentinels — values hand-tuned by deliberate visual
calibration — are preserved exactly even when consolidation looks
tempting (Confirmation success-check halo at 22%, PaymentMethod selected
card glow at 12% / 35% — those numbers are the design, not arithmetic).

The rule applies to **kiosk components** (which mirror the prototype CSS
1:1) and to **kiosk-truth previews** (foundations and component pages
that render kiosk surfaces). It does not apply to **DS-chrome** —
hover states on the docs sidebar, table header tints in the PropsTable,
the focus ring around the GitHub link. Those surfaces are docs UX, not
product contract; Tailwind alpha modifiers (`bg-accent/5`,
`hover:border-accent/40`) read more directly than inventing
`bg-accent-bg-hover`, and the CSS the compiler emits is identical
either way.

The split keeps the token catalog honest. Adding a translucent value
to the system is a deliberate act with a name attached. Composing one
on the fly inside a Tailwind class string is a docs-site convenience.
Mixing the two collapses the discipline — once a kiosk component carries
an inline alpha, the next contributor has cover for theirs, and the
catalog stops being canonical. The rule draws the line where it
matters.

## 4. Component API surface

Slots carry content. Props carry variance. This split keeps components
readable and makes Astro work with the grain.

```astro
<CTAButton variant="primary" size="lg" fullWidth>
  Continue
  <KioskIcon slot="trailing" name="arrow-right" size={18} />
</CTAButton>
```

`variant`, `size`, and `fullWidth` are variance — they pick one option
from a small enum. The button label and the trailing icon are content —
they vary freely per instance and consumers want the full power of HTML
there. Expressing "icon before or after label" as a prop would either
force string templates or force a second prop (`leadingIcon`), both worse
than a named slot.

Every component has at least one escape hatch, named and documented.
`Card` takes `height: number | 'auto'` for the PaymentMethod alignment
case. `ComponentPreview` takes `noStageReset: boolean` for token
catalogs where the "stage" is decorative and kiosk-truth resets would
break docs-site AA. Without escape hatches, one-off deviations become
utility-class overrides that nothing tracks. With them, every deviation
is a prop with a JSDoc entry and a row in the PropsTable, so a future
reader can see the full set.

A component is "done" when three things exist: the `.astro` file, a
JSDoc block at the top describing variants and slots, and a row per prop
in `src/lib/component-props.ts`. Missing any of the three means the
component is undocumented, even if the code works.

### Interactive demos: state on the element, not in a framework

When a component is interactive in the kiosk product (Card as a radio,
Numpad as a numeric input), the docs preview is interactive too. The
implementation pattern is deliberate: vanilla-JS island plus
data-attributes on the rendered element, no framework state, no
re-render cycle.

`Card.astro` carries `data-card-state` on its root. Tailwind data-*
modifiers in the same file (`data-[card-state=selected]:border-primary`,
`group-data-[card-state=selected]:bg-success-tint-soft`) drive every
chrome change from that one attribute. The interactive wrapper
(`InteractiveCardDemo.astro`) is a thin Astro component that emits a
`<button>` per option and a `<script is:inline>` that flips the
attribute on click and arrow-key navigation. The Card's variant prop
still picks the SSR initial state, so the rendered HTML at variant
`"selected"` is pixel-identical to the wrapper's first paint.

This is not framework agnosticism for its own sake. It serves three
constraints. **One**, the docs site ships zero JS frameworks for
interactivity, so the bundle stays a few KB instead of hundreds. **Two**,
the component file remains the single source of truth for chrome — the
wrapper does not reimplement the card's borders, tile, or check badge.
**Three**, future kiosk components that ship interactive (Numpad's
keypad pressing, hypothetical toggle switches) follow the same recipe
without inventing a new pattern per component.

The contract shows up in three places. The component's data-attribute
is documented in its JSDoc. The interactive wrapper carries a script
block with a `select(target)` function that flips both `aria-checked`
on the button and `data-*` on the inner element. The PreviewSpec row
on the docs page calls out the interaction explicitly ("Try it · click
+ arrow keys") so a reader knows the preview is live, not a still.

## 5. Three-surface documentation

Each component is documented in three surfaces, and each surface serves a
different audience.

**JSDoc** at the top of the `.astro` file serves the IDE. A developer
importing the component sees the variants, slots, and height behaviour
inline on hover. This is the only surface that describes the full API
including internal notes on why a default exists.

**PropsTable** on the docs site serves the component-consumer. It
enumerates props with types and descriptions. It does not document
internal behaviour; it documents the contract.

**ComponentPreview + PreviewSpec** on the docs site serves the copy-paste
consumer. The preview shows the component on the real kiosk surface with
a flat list of tokens in the footer (width, padding, radius, border,
colours with rgba values). A reader who wants to reproduce the look in
Figma or in another codebase can read the specs without touching any
code.

The three surfaces rarely duplicate. JSDoc covers behaviour and
rationale, PropsTable covers the API contract, specs cover the
appearance. When they disagree, the appearance specs win — they are the
evidence that the preview renders at the declared values.

A corollary worth stating: the specs row is a contract, not a
description. If a row claims "Item BG: --color-dark-panel · 6%" and
the markup actually renders `bg-dark-panel/8`, the docs lie. The
preview pixel a reader sees and the spec they copy must match. Spec
drift is a documentation bug indistinguishable from a styling bug —
both produce the same outcome (a reader who reproduces the wrong
thing). The audit cycle in Section 8 catches both with the same
review.

## 6. Build-time constraints

Two constraints shape how files are read and how dependencies are
loaded.

Files read at build time use Vite's `?raw` import, never
`fs.readFileSync`. The Token Export page generates its snippets from
`tokens.css` at build time:

```ts
import tokensCss from '../styles/tokens.css?raw';
```

On Vercel, `fs.readFileSync` with `import.meta.url` resolves to the
build output directory, not the source directory, so the read either
fails or returns stale content. The `?raw` import is resolved by Vite at
build time, inlined into the bundle, and works identically on local dev
and on Vercel.

External dependencies are allowlisted per layer. Runtime libraries
(`astro`, `@astrojs/tailwind`, `tailwindcss`) are explicit in `package.json`.
Fonts are self-hosted (Outfit variable font under `/public/fonts`) so the
site has no external font request and no FOUT. Icons are inlined through
`KioskIcon`, which contains the FontAwesome Solid glyphs as hand-copied
SVG paths. There is no runtime CDN dependency and no `<script src="...">`
in any page.

The reason is resilience. A CDN outage should not bring down the docs
site, and Lighthouse performance numbers should not depend on a third
party's cache. Both constraints trade a little build complexity for full
control over what the browser loads.

## 7. Minimum-viable scope

The docs site deliberately avoids features that do not earn their
complexity. Decisions below were made once and hold until the portfolio
target changes.

The site is **multi-route**: nineteen file-based routes grouped under
foundations, components, and resources, each page loading only its own
content. It did not start that way — the first version was a single
page with anchor navigation, chosen because "everything" was under
250 KB gzipped and rendered in under a second on mid-range hardware.
The split came when the system outgrew the anchor model: deep-linking
to a specific component or foundation mattered more than eager-loading
the whole catalogue, and the sidebar needed real routes to express
grouping. The principle stands either way: pick the architecture the
current nav depth earns, not the one the roadmap flatters.

There are **no "Soon" chips**. Every section on the site corresponds to a
component the prototype actually has. Roadmap items live in the CHANGELOG's
`[Unreleased]` block, not as greyed-out cards in the nav. A Soon chip is
a promise the reader cannot use; a CHANGELOG entry is a commitment with
a version number next to it.

The **root font-size is fixed at 16 px** rather than scaling with viewport.
`rem` spacing still works, but the scale factor does not change as the
window shrinks. This is a minimum-viable choice: the kiosk is pinned at
1920×1080 regardless of the docs site's viewport, so scaling the docs
site's type to a phone viewport would make the previews look different
from the kiosk. A fixed root keeps the preview stages stable across
breakpoints and makes mobile responsive work (see `ACCESSIBILITY.md`) a
layout problem, not a typography problem.

These decisions cost features that a DS at the next scale tier would
want. At this scale — single product, single surface, portfolio target —
they trade cost for velocity, and the trade is deliberate.

## 8. Cross-page fidelity audits

The hierarchy in Section 1 (`.tsx` wins) is not a one-time alignment.
The prototype evolves: new screens land, hex values get refined, a button
height shifts from 48 to 52. The DS is a mirror that needs polishing
on a cadence, not a snapshot frozen at the version it was last
authored.

The audit cycle has a fixed shape. Every component page in the docs
gets reviewed against the prototype source it documents — not in
isolation, but cross-page. If the Numpad preview uses `bg-numpad-key`
and the Transactions preview uses `bg-dark-panel/8` to express the
same surface concept, the system has drifted into two patterns where
one would do. Auditing each page in isolation would never catch that;
auditing them together against `urbs-totem/src/screens/*.tsx` does.

The audit produces three categories of finding. **Drift**: a value the
DS renders that the prototype does not (an invented "VALUE" badge in the
Numpad demo, a `border-accent/15` where the prototype uses
`--color-on-dark-border`). **Token bypass**: a value that matches
the prototype by RGB but bypasses the named token
(`text-white/70` instead of `text-on-dark-text-strong`). **Spec
mismatch**: a PreviewSpec row claiming one value while the markup
renders another. Each has a different root cause and a different fix —
drift is a deletion or substitution, bypass is a rename, spec
mismatch is a doc edit. Conflating them produces a vague "tokens
sweep" PR that cleans nothing properly.

The split between visual change and rename matters at PR time. A
fidelity fix that shifts pixels (the Transactions surface from
`dark-panel/8` to `on-dark-surface-strong` — a denser white tint) ships
with a screenshot diff and is verified against the prototype's
appearance. A token rename (`text-white/70` to
`text-on-dark-text-strong`, same RGB) ships without a screenshot — the
verification is `getComputedStyle()` returning the same string before
and after. Mixing the two in one PR dilutes the visual approval gate;
half the changes ride on a screenshot they did not need, and half
ride on no screenshot when they should have one. Two PRs cost a few
minutes more and protect both halves.

The cycle is not paranoid. It runs after substantive feature work
(when a new component lands, or when a token family is exposed) and
when the prototype gets a meaningful update. It does not run on every
commit. The discipline is in the comparison cross-page, not the
frequency.

## Reading next

- `ACCESSIBILITY.md` — the full WCAG exception list with contrast ratios
  and rationale.
- `CHANGELOG.md` — release history with breaking changes, additions, and
  fixes tagged per version.
- `src/components/kiosk/*.astro` — each component's JSDoc header walks
  through the variants, slots, and defaults for that component.
- `src/lib/component-props.ts` — the source of the PropsTable rows
  rendered on the docs site.
- `src/lib/usage-snippets.ts` — copy-paste snippets rendered below each
  component preview.
