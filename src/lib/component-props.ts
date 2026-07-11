/**
 * Component props catalog — drives the <PropsTable /> rendered below each
 * Usage block on the docs home.
 *
 * One entry per component, shaped as an array of prop/slot rows. Slots are
 * included as rows with `name: 'slot: name'` — Astro doesn't model slots as
 * props in `Astro.props`, but consumers need the same info in one place.
 *
 * Types are written as literal union strings so a consumer can copy-paste
 * them directly into their own TS (e.g. `'primary' | 'secondary' | 'ghost'`).
 */

export interface PropRow {
  /** Prop identifier or `slot: <name>` for slots. */
  name: string;
  /** Type string — literal unions preferred over abstract names. */
  type: string;
  /** Default value (as source would render it), or `—` if none. */
  default: string;
  /** One-sentence purpose. */
  description: string;
  /** Required prop (renders an inline badge next to the name). */
  required?: boolean;
  /** Distinguishes slot rows from prop rows in the UI. */
  kind?: 'prop' | 'slot';
}

export const ctaButtonProps: PropRow[] = [
  {
    name: 'variant',
    type: "'primary' | 'secondary' | 'ghost'",
    default: "'primary'",
    description: 'Visual treatment — primary (green fill), secondary (outlined), ghost (text-only).',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    default: "'md'",
    description: 'Height + padding + text scale (44 / 52 / 60).',
  },
  {
    name: 'type',
    type: "'button' | 'submit' | 'reset'",
    default: "'button'",
    description: 'Native button `type` attribute.',
  },
  {
    name: 'label',
    type: 'string',
    default: '—',
    description: 'Accessible label for icon-only or ambiguous buttons (maps to `aria-label`).',
  },
  {
    name: 'fullWidth',
    type: 'boolean',
    default: 'false',
    description: 'Stretches the button to container width (mirrors the app `fullWidth` prop).',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
  },
  { name: 'slot: leading',  type: '—', default: '—', description: 'Leading icon slot.',  kind: 'slot' },
  { name: 'slot: (default)', type: '—', default: '—', description: 'Button label / children.', kind: 'slot' },
  { name: 'slot: trailing', type: '—', default: '—', description: 'Trailing icon slot.', kind: 'slot' },
];

export const kioskButtonProps: PropRow[] = [
  {
    name: 'variant',
    type: "'primary' | 'primary-dark' | 'ghost-light' | 'ghost-dark'",
    default: "'primary'",
    description: 'Navy fill for TopBar/Exit; dark variant adds a subtle border to read over dark panels.',
  },
  {
    name: 'size',
    type: "'sm' | 'md'",
    default: "'md'",
    description: 'md = kiosk full (min-h touch 48px · 17px text) · sm = compact preview (40px · 14px).',
  },
  {
    name: 'type',
    type: "'button' | 'submit' | 'reset'",
    default: "'button'",
    description: 'Native button `type` attribute.',
  },
  {
    name: 'label',
    type: 'string',
    default: '—',
    description: 'Accessible label (maps to `aria-label`).',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
  },
  { name: 'slot: leading',  type: '—', default: '—', description: 'Leading icon slot.',  kind: 'slot' },
  { name: 'slot: (default)', type: '—', default: '—', description: 'Button label / children.', kind: 'slot' },
  { name: 'slot: trailing', type: '—', default: '—', description: 'Trailing icon slot.', kind: 'slot' },
];

export const balancePillProps: PropRow[] = [
  {
    name: 'value',
    type: 'string',
    default: '—',
    description: 'Pre-formatted monetary value — e.g. `"R$ 50,00"`. Uses tabular-nums so digits align.',
    required: true,
  },
  {
    name: 'label',
    type: 'string',
    default: "'Available balance'",
    description: 'Uppercase label above the value. Kept short; truncation is consumer responsibility.',
  },
  {
    name: 'surface',
    type: "'light' | 'dark'",
    default: "'light'",
    description: 'Background the pill sits on — controls the inactive border + backdrop blur.',
  },
  {
    name: 'state',
    type: "'ok' | 'low'",
    default: "'ok'",
    description: 'ok → green value; low → red value (caller renders the "Low balance" warning alongside).',
  },
  {
    name: 'size',
    type: "'sm' | 'md'",
    default: "'md'",
    description: 'md = kiosk full (label 13 · value 22) · sm = compact preview (label 11 · value 18).',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
  },
];

export const languageButtonProps: PropRow[] = [
  {
    name: 'code',
    type: "'pt' | 'en' | 'es'",
    default: '—',
    description: 'Language this button represents. Drives label (PT/EN/ES) and flag asset.',
    required: true,
  },
  {
    name: 'active',
    type: 'boolean',
    default: 'false',
    description: 'True when this is the currently-selected language (teal fill, white label, no border).',
  },
  {
    name: 'surface',
    type: "'light' | 'dark'",
    default: "'light'",
    description: 'Background the button sits on — controls the inactive styling.',
  },
  {
    name: 'size',
    type: "'sm' | 'md'",
    default: "'md'",
    description: 'md = kiosk full (1920px) · sm = DS preview / mobile.',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
  },
];

export const cardProps: PropRow[] = [
  {
    name: 'variant',
    type: "'default' | 'selected'",
    default: "'default'",
    description: 'default → 2px border + soft shadow · selected → 3px primary border + green-glow shadow + check badge.',
  },
  {
    name: 'height',
    type: "number | 'auto'",
    default: "'auto'",
    description: "auto → grows with content · number → pinned pixel height (e.g. 260 for PaymentMethod's aligned pair).",
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
  },
  { name: 'slot: icon',       type: '—', default: '—', description: 'Icon glyph, consumer-sized (~28px to match the kiosk). Card renders the 64×64 tile wrapper automatically.', kind: 'slot' },
  { name: 'slot: (default)',  type: '—', default: '—', description: 'Card title.', kind: 'slot' },
  { name: 'slot: subtitle',   type: '—', default: '—', description: 'Secondary copy under the title.', kind: 'slot' },
  { name: 'slot: check-icon', type: '—', default: '—', description: 'Custom check icon for the selected-state badge (defaults to an inline SVG).', kind: 'slot' },
];
