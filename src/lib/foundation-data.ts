/**
 * URBS Design System — foundation data
 *
 * Static reference data shared by foundation pages (colors / typography /
 * spacing / radius / shadows / iconography). Decouples docs content from
 * the actual token values in tokens.css.
 *
 * Hex values mirror the primitive tokens in src/styles/tokens.css. If they
 * drift, tests in production will surface (see preview-stage reset).
 */

// ────── Colors — primitive (raw hex) ──────
// `rolePt` is the PT-BR docs column for `role`. Token names, hex values
// and alpha strings are never localized (D2 spec) — where the role IS a
// token name, both columns match on purpose.
export const primitive = [
  { name: 'green-400',  hex: '#2ECE78', role: 'URBS primary',   rolePt: 'primary URBS' },
  { name: 'green-600',  hex: '#25A862', role: 'primary-dark',   rolePt: 'primary-dark' },
  { name: 'teal-500',   hex: '#00B4AE', role: 'accent',         rolePt: 'accent' },
  { name: 'aqua-100',   hex: '#B1FFFA', role: 'URBS wordmark',  rolePt: 'wordmark URBS' },
  { name: 'navy-900',   hex: '#1A2332', role: 'body text',      rolePt: 'texto de corpo' },
  { name: 'navy-800',   hex: '#1C2A3A', role: 'dark panel',     rolePt: 'painel dark' },
  { name: 'slate-600',  hex: '#526679', role: '—',              rolePt: '—' },
  { name: 'slate-500',  hex: '#6B7B8D', role: 'text-secondary', rolePt: 'text-secondary' },
  { name: 'slate-400',  hex: '#9EAAB7', role: 'text-muted',     rolePt: 'text-muted' },
  { name: 'slate-300',  hex: '#C8CDD5', role: 'border-strong',  rolePt: 'border-strong' },
  { name: 'slate-200',  hex: '#E5E8ED', role: 'border',         rolePt: 'border' },
  { name: 'grey-100',   hex: '#F0F2F5', role: 'bg',             rolePt: 'bg' },
  { name: 'white',      hex: '#FFFFFF', role: 'surface',        rolePt: 'surface' },
  { name: 'red-500',    hex: '#E5484D', role: 'error',          rolePt: 'error' },
  { name: 'red-600',    hex: '#C8323A', role: 'error-text',     rolePt: 'error-text' },
  { name: 'amber-500',  hex: '#F5A623', role: 'warning',        rolePt: 'warning' },
] as const;

// ────── Colors — semantic (meaning-based aliases) ──────
export const semantic = [
  { name: 'bg',              cssVar: '--color-bg',              role: 'Page background',   rolePt: 'Fundo da página' },
  { name: 'surface',         cssVar: '--color-surface',         role: 'Card / panel',      rolePt: 'Card / painel' },
  { name: 'surface-raised',  cssVar: '--color-surface-raised',  role: 'Elevated card',     rolePt: 'Card elevado' },
  { name: 'surface-sunken',  cssVar: '--color-surface-sunken',  role: 'Inset well',        rolePt: 'Recesso interno' },
  { name: 'dark-panel',      cssVar: '--color-dark-panel',      role: 'Kiosk dark split',  rolePt: 'Split escuro do kiosk' },
  { name: 'text',            cssVar: '--color-text',            role: 'Primary copy',      rolePt: 'Texto principal' },
  { name: 'text-secondary',  cssVar: '--color-text-secondary',  role: 'Body secondary',    rolePt: 'Corpo secundário' },
  { name: 'text-muted',      cssVar: '--color-text-muted',      role: 'Labels / hints',    rolePt: 'Labels / dicas' },
  { name: 'border',          cssVar: '--color-border',          role: 'Dividers',          rolePt: 'Divisores' },
  { name: 'border-strong',   cssVar: '--color-border-strong',   role: 'Focused dividers',  rolePt: 'Divisores em foco' },
] as const;

// ────── Colors — component (role-based brand & feedback) ──────
export const component = [
  { name: 'primary',       cssVar: '--color-primary',       role: 'Affirmative CTA',      rolePt: 'CTA afirmativo' },
  { name: 'primary-dark',  cssVar: '--color-primary-dark',  role: 'CTA pressed',          rolePt: 'CTA pressionado' },
  { name: 'accent',        cssVar: '--color-accent',        role: 'Highlight / links',    rolePt: 'Destaque / links' },
  { name: 'success',       cssVar: '--color-success',       role: 'Positive feedback',    rolePt: 'Feedback positivo' },
  { name: 'error',         cssVar: '--color-error',         role: 'Destructive / errors', rolePt: 'Destrutivo / erros' },
  { name: 'error-text',    cssVar: '--color-error-text',    role: 'Red text on light',    rolePt: 'Texto vermelho no claro' },
  { name: 'warning',       cssVar: '--color-warning',       role: 'Caution',              rolePt: 'Atenção' },
] as const;

// ────── Colors — translucent tints (kiosk Layer 3) ──────
// Six families of semi-transparent tokens that ship under the kiosk
// surfaces. Each tile in the docs renders the swatch over the surface
// the token actually lives on (dark navy for on-dark families, white
// for brand/feedback tints) so the preview matches production.

export const numpadTints = [
  { name: 'numpad-key',                    cssVar: '--color-numpad-key',                    role: 'Default key fill', rolePt: 'Preenchimento padrão de tecla', alpha: 'navy 85%' },
  { name: 'numpad-key-border',             cssVar: '--color-numpad-key-border',             role: 'Key outline',      rolePt: 'Contorno de tecla',             alpha: 'white 15%' },
  { name: 'numpad-preset-selected',        cssVar: '--color-numpad-preset-selected',        role: 'Selected preset',  rolePt: 'Preset selecionado',            alpha: 'green 25%' },
  { name: 'numpad-preset-selected-border', cssVar: '--color-numpad-preset-selected-border', role: 'Selected outline', rolePt: 'Contorno do selecionado',       alpha: 'green 50%' },
  { name: 'numpad-delete',                 cssVar: '--color-numpad-delete',                 role: 'Delete fill',      rolePt: 'Preenchimento do delete',       alpha: 'red 70%' },
  { name: 'numpad-delete-border',          cssVar: '--color-numpad-delete-border',          role: 'Delete outline',   rolePt: 'Contorno do delete',            alpha: 'red 85%' },
] as const;

export const onDarkTints = [
  { name: 'on-dark-surface-faint',  cssVar: '--color-on-dark-surface-faint',  role: 'Whisper pill bg',     rolePt: 'Fundo do whisper pill',  alpha: 'white 6%' },
  { name: 'on-dark-surface',        cssVar: '--color-on-dark-surface',        role: 'Subtle surface',      rolePt: 'Superfície sutil',       alpha: 'white 10%' },
  { name: 'on-dark-surface-strong', cssVar: '--color-on-dark-surface-strong', role: 'Pill on overlay',     rolePt: 'Pill sobre overlay',     alpha: 'navy 85% (alias)' },
  { name: 'on-dark-border',         cssVar: '--color-on-dark-border',         role: 'Default border',      rolePt: 'Borda padrão',           alpha: 'white 15%' },
  { name: 'on-dark-border-strong',  cssVar: '--color-on-dark-border-strong',  role: 'Strong border',       rolePt: 'Borda forte',            alpha: 'white 25%' },
  { name: 'on-dark-text-faint',     cssVar: '--color-on-dark-text-faint',     role: 'Hint / disabled',     rolePt: 'Dica / desabilitado',    alpha: 'white 40%' },
  { name: 'on-dark-text-muted',     cssVar: '--color-on-dark-text-muted',     role: 'Secondary text',      rolePt: 'Texto secundário',       alpha: 'white 55%' },
  { name: 'on-dark-text',           cssVar: '--color-on-dark-text',           role: 'Default text',        rolePt: 'Texto padrão',           alpha: 'white 65%' },
  { name: 'on-dark-text-strong',    cssVar: '--color-on-dark-text-strong',    role: 'Prominent text',      rolePt: 'Texto proeminente',      alpha: 'white 70%' },
] as const;

export const onDarkRecessTints = [
  { name: 'on-dark-recess',       cssVar: '--color-on-dark-recess',       role: 'Recessed surface',  rolePt: 'Superfície rebaixada',  alpha: 'black 30%' },
  { name: 'on-dark-shadow-tint',  cssVar: '--color-on-dark-shadow-tint',  role: 'Drop-shadow tint',  rolePt: 'Tint de drop-shadow',   alpha: 'black 40%' },
] as const;

export const successTints = [
  { name: 'success-bg-faint',     cssVar: '--color-success-bg-faint',     role: 'Whisper bg',          rolePt: 'Fundo whisper',          alpha: 'green 4%' },
  { name: 'success-bg',           cssVar: '--color-success-bg',           role: 'Default bg',          rolePt: 'Fundo padrão',           alpha: 'green 10%' },
  { name: 'success-tint-soft',    cssVar: '--color-success-tint-soft',    role: 'Card glow soft',      rolePt: 'Glow suave do card',     alpha: 'green 12% · sentinel' },
  { name: 'success-border-faint', cssVar: '--color-success-border-faint', role: 'Faint border',        rolePt: 'Borda tênue',            alpha: 'green 15%' },
  { name: 'success-tint-medium',  cssVar: '--color-success-tint-medium',  role: 'Confirmation halo',   rolePt: 'Halo de confirmação',    alpha: 'green 22% · sentinel' },
  { name: 'success-border',       cssVar: '--color-success-border',       role: 'Default border',      rolePt: 'Borda padrão',           alpha: 'green 30%' },
  { name: 'success-tint-strong',  cssVar: '--color-success-tint-strong',  role: 'Card glow strong',    rolePt: 'Glow forte do card',     alpha: 'green 35% · sentinel' },
] as const;

export const accentTints = [
  { name: 'accent-bg-faint', cssVar: '--color-accent-bg-faint', role: 'Whisper bg',     rolePt: 'Fundo whisper',  alpha: 'teal 6%' },
  { name: 'accent-border',   cssVar: '--color-accent-border',   role: 'Default border', rolePt: 'Borda padrão',   alpha: 'teal 20%' },
  { name: 'accent-strong',   cssVar: '--color-accent-strong',   role: 'Strong tint',    rolePt: 'Tint forte',     alpha: 'teal 40%' },
] as const;

export const feedbackTints = [
  { name: 'error-bg',       cssVar: '--color-error-bg',       role: 'Failure ring bg',    rolePt: 'Fundo do anel de falha',  alpha: 'red 10%' },
  { name: 'error-border',   cssVar: '--color-error-border',   role: 'Failure ring',       rolePt: 'Anel de falha',           alpha: 'red 30%' },
  { name: 'warning-bg',     cssVar: '--color-warning-bg',     role: 'Warning callout bg', rolePt: 'Fundo do callout de warning', alpha: 'amber 8%' },
  { name: 'warning-border', cssVar: '--color-warning-border', role: 'Warning callout',    rolePt: 'Callout de warning',      alpha: 'amber 20%' },
] as const;

// ────── Spacing — 4-base scale ──────
export const spacing = [
  { token: 'space-1',  px: 4 },
  { token: 'space-xs', px: 6 },
  { token: 'space-2',  px: 8 },
  { token: 'space-3',  px: 12 },
  { token: 'space-4',  px: 16 },
  { token: 'space-6',  px: 24 },
  { token: 'space-8',  px: 32 },
  { token: 'space-12', px: 48 },
  { token: 'space-16', px: 64 },
] as const;

// ────── Radii ──────
export const radii = [
  { token: 'xs',   px: 6,   cssVar: '--radius-xs' },
  { token: 'sm',   px: 8,   cssVar: '--radius-sm' },
  { token: 'md',   px: 10,  cssVar: '--radius-md' },
  { token: 'lg',   px: 12,  cssVar: '--radius-lg' },
  { token: 'xl',   px: 14,  cssVar: '--radius-xl' },
  { token: '2xl',  px: 16,  cssVar: '--radius-xxl' },
  { token: 'full', px: 999, cssVar: '--radius-full' },
] as const;

// ────── Border weights — semantic stroke widths ──────
export const borderWeights = [
  { label: 'subtle',      weight: '1px',   note: 'card outlines',       notePt: 'contornos de card' },
  { label: 'balance',     weight: '1.5px', note: 'balance pill',        notePt: 'balance pill' },
  { label: 'interactive', weight: '2px',   note: 'buttons, inputs',     notePt: 'botões, inputs' },
  { label: 'selected',    weight: '3px',   note: 'selected card state', notePt: 'estado selected do card' },
] as const;

// ────── Shadows — Geist-inspired elevation scale ──────
export const shadows = [
  { token: 'xs', cssVar: '--shadow-xs' },
  { token: 'sm', cssVar: '--shadow-sm' },
  { token: 'md', cssVar: '--shadow-md' },
  { token: 'lg', cssVar: '--shadow-lg' },
] as const;

// ────── Iconography — kiosk glyphs (FA 6 Solid) ──────
export const kioskIconNames = [
  'credit-card',
  'arrow-right',
  'arrow-left',
  'check',
  'circle-check',
  'triangle-exclamation',
  'pen',
  'delete-left',
  'money-bill',
  'spinner',
  'hand-pointer',
  'receipt',
  'rotate-right',
  'xmark',
  'right-from-bracket',
] as const;
