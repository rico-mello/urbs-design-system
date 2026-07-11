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
 *
 * `descriptionPt` is the PT-BR docs column for `description`; PropsTable
 * picks it by locale. Names, types and defaults are never localized.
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
  /** PT-BR translation of `description` (PropsTable resolves by locale). */
  descriptionPt?: string;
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
    descriptionPt: 'Tratamento visual — primary (preenchimento verde), secondary (contornado), ghost (só texto).',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    default: "'md'",
    description: 'Height + padding + text scale (44 / 52 / 60).',
    descriptionPt: 'Altura + padding + escala de texto (44 / 52 / 60).',
  },
  {
    name: 'type',
    type: "'button' | 'submit' | 'reset'",
    default: "'button'",
    description: 'Native button `type` attribute.',
    descriptionPt: 'Atributo `type` nativo do botão.',
  },
  {
    name: 'label',
    type: 'string',
    default: '—',
    description: 'Accessible label for icon-only or ambiguous buttons (maps to `aria-label`).',
    descriptionPt: 'Label acessível para botões só de ícone ou ambíguos (mapeia para `aria-label`).',
  },
  {
    name: 'fullWidth',
    type: 'boolean',
    default: 'false',
    description: 'Stretches the button to container width (mirrors the app `fullWidth` prop).',
    descriptionPt: 'Estica o botão até a largura do container (espelha a prop `fullWidth` do app).',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
    descriptionPt: 'Classes extras anexadas ao elemento raiz.',
  },
  { name: 'slot: leading',  type: '—', default: '—', description: 'Leading icon slot.',  descriptionPt: 'Slot do ícone leading.',  kind: 'slot' },
  { name: 'slot: (default)', type: '—', default: '—', description: 'Button label / children.', descriptionPt: 'Label / conteúdo do botão.', kind: 'slot' },
  { name: 'slot: trailing', type: '—', default: '—', description: 'Trailing icon slot.', descriptionPt: 'Slot do ícone trailing.', kind: 'slot' },
];

export const kioskButtonProps: PropRow[] = [
  {
    name: 'variant',
    type: "'primary' | 'primary-dark' | 'ghost-light' | 'ghost-dark'",
    default: "'primary'",
    description: 'Navy fill for TopBar/Exit; dark variant adds a subtle border to read over dark panels.',
    descriptionPt: 'Preenchimento navy para TopBar/Exit; a variante dark adiciona uma borda sutil para leitura sobre painéis escuros.',
  },
  {
    name: 'size',
    type: "'sm' | 'md'",
    default: "'md'",
    description: 'md = kiosk full (min-h touch 48px · 17px text) · sm = compact preview (40px · 14px).',
    descriptionPt: 'md = kiosk completo (min-h touch 48px · texto 17px) · sm = preview compacto (40px · 14px).',
  },
  {
    name: 'type',
    type: "'button' | 'submit' | 'reset'",
    default: "'button'",
    description: 'Native button `type` attribute.',
    descriptionPt: 'Atributo `type` nativo do botão.',
  },
  {
    name: 'label',
    type: 'string',
    default: '—',
    description: 'Accessible label (maps to `aria-label`).',
    descriptionPt: 'Label acessível (mapeia para `aria-label`).',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
    descriptionPt: 'Classes extras anexadas ao elemento raiz.',
  },
  { name: 'slot: leading',  type: '—', default: '—', description: 'Leading icon slot.',  descriptionPt: 'Slot do ícone leading.',  kind: 'slot' },
  { name: 'slot: (default)', type: '—', default: '—', description: 'Button label / children.', descriptionPt: 'Label / conteúdo do botão.', kind: 'slot' },
  { name: 'slot: trailing', type: '—', default: '—', description: 'Trailing icon slot.', descriptionPt: 'Slot do ícone trailing.', kind: 'slot' },
];

export const balancePillProps: PropRow[] = [
  {
    name: 'value',
    type: 'string',
    default: '—',
    description: 'Pre-formatted monetary value — e.g. `"R$ 50,00"`. Uses tabular-nums so digits align.',
    descriptionPt: 'Valor monetário pré-formatado — ex.: `"R$ 50,00"`. Usa tabular-nums para alinhar os dígitos.',
    required: true,
  },
  {
    name: 'label',
    type: 'string',
    default: "'Available balance'",
    description: 'Uppercase label above the value. Kept short; truncation is consumer responsibility.',
    descriptionPt: 'Label em maiúsculas acima do valor. Mantido curto; truncar é responsabilidade do consumidor.',
  },
  {
    name: 'surface',
    type: "'light' | 'dark'",
    default: "'light'",
    description: 'Background the pill sits on — controls the inactive border + backdrop blur.',
    descriptionPt: 'Fundo sobre o qual o pill assenta — controla a borda inativa + backdrop blur.',
  },
  {
    name: 'state',
    type: "'ok' | 'low'",
    default: "'ok'",
    description: 'ok → green value; low → red value (caller renders the "Low balance" warning alongside).',
    descriptionPt: 'ok → valor verde; low → valor vermelho (o chamador exibe o aviso de "Low balance" ao lado).',
  },
  {
    name: 'size',
    type: "'sm' | 'md'",
    default: "'md'",
    description: 'md = kiosk full (label 13 · value 22) · sm = compact preview (label 11 · value 18).',
    descriptionPt: 'md = kiosk completo (label 13 · valor 22) · sm = preview compacto (label 11 · valor 18).',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
    descriptionPt: 'Classes extras anexadas ao elemento raiz.',
  },
];

export const languageButtonProps: PropRow[] = [
  {
    name: 'code',
    type: "'pt' | 'en' | 'es'",
    default: '—',
    description: 'Language this button represents. Drives label (PT/EN/ES) and flag asset.',
    descriptionPt: 'Idioma que este botão representa. Define o label (PT/EN/ES) e o asset da bandeira.',
    required: true,
  },
  {
    name: 'active',
    type: 'boolean',
    default: 'false',
    description: 'True when this is the currently-selected language (teal fill, white label, no border).',
    descriptionPt: 'True quando este é o idioma selecionado no momento (preenchimento teal, label branco, sem borda).',
  },
  {
    name: 'surface',
    type: "'light' | 'dark'",
    default: "'light'",
    description: 'Background the button sits on — controls the inactive styling.',
    descriptionPt: 'Fundo sobre o qual o botão assenta — controla o estilo inativo.',
  },
  {
    name: 'size',
    type: "'sm' | 'md'",
    default: "'md'",
    description: 'md = kiosk full (1920px) · sm = DS preview / mobile.',
    descriptionPt: 'md = kiosk completo (1920px) · sm = preview do DS / mobile.',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
    descriptionPt: 'Classes extras anexadas ao elemento raiz.',
  },
];

export const cardProps: PropRow[] = [
  {
    name: 'variant',
    type: "'default' | 'selected'",
    default: "'default'",
    description: 'default → 2px border + soft shadow · selected → 3px primary border + green-glow shadow + check badge.',
    descriptionPt: 'default → borda 2px + sombra suave · selected → borda primary 3px + sombra green-glow + badge de check.',
  },
  {
    name: 'height',
    type: "number | 'auto'",
    default: "'auto'",
    description: "auto → grows with content · number → pinned pixel height (e.g. 260 for PaymentMethod's aligned pair).",
    descriptionPt: 'auto → cresce com o conteúdo · number → altura fixa em pixels (ex.: 260 para o par alinhado do PaymentMethod).',
  },
  {
    name: 'class',
    type: 'string',
    default: '—',
    description: 'Extra classes appended to the root element.',
    descriptionPt: 'Classes extras anexadas ao elemento raiz.',
  },
  { name: 'slot: icon',       type: '—', default: '—', description: 'Icon glyph, consumer-sized (~28px to match the kiosk). Card renders the 64×64 tile wrapper automatically.', descriptionPt: 'Glifo do ícone, dimensionado pelo consumidor (~28px para casar com o kiosk). O Card renderiza o tile de 64×64 automaticamente.', kind: 'slot' },
  { name: 'slot: (default)',  type: '—', default: '—', description: 'Card title.', descriptionPt: 'Título do card.', kind: 'slot' },
  { name: 'slot: subtitle',   type: '—', default: '—', description: 'Secondary copy under the title.', descriptionPt: 'Texto secundário sob o título.', kind: 'slot' },
  { name: 'slot: check-icon', type: '—', default: '—', description: 'Custom check icon for the selected-state badge (defaults to an inline SVG).', descriptionPt: 'Ícone de check customizado para o badge do estado selected (padrão: SVG inline).', kind: 'slot' },
];
