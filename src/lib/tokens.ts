/**
 * Token parser + formatters for the Token Export docs section.
 *
 * Reads `src/styles/tokens.css` at build time (Astro SSG), extracts
 * primitives + semantic values + scales, resolves `var(--primitive-X)`
 * references to their hex equivalents, and formats them into the two
 * code blocks the docs show (Style Dictionary JSON + CSS custom properties).
 *
 * Single source of truth: `tokens.css`. Whenever a primitive or semantic
 * value changes there, the docs update on the next build — no duplication.
 *
 * Scope:
 * - Docs show a curated subset (see DOC_COLORS / DOC_SPACING / DOC_RADIUS).
 * - Color values are fully resolved (no `var(...)` in output) because the
 *   JSON/CSS snippets are hand-off artifacts for consumers outside the repo.
 * - Dark-mode overrides are NOT emitted — docs cover the kiosk's fixed
 *   light theme only.
 *
 * Implementation note: uses Vite's `?raw` import so the CSS contents are
 * inlined into the bundle at build time. `fs.readFileSync` with
 * `import.meta.url` breaks on Vercel because the bundled module resolves
 * paths relative to `/dist/...` where tokens.css does not exist.
 */
import tokensCssRaw from '../styles/tokens.css?raw';

/** Shape of the parsed token set exposed to callers. */
export interface TokenSet {
  /** Semantic color name → resolved hex. Order-preserving (matches DOC_COLORS). */
  colors: Array<{ name: string; value: string }>;
  /** Spacing scale (px values). Order-preserving (matches DOC_SPACING). */
  spacing: Array<{ name: string; value: string }>;
  /** Radius scale (px / 999px). Order-preserving (matches DOC_RADIUS). */
  radius: Array<{ name: string; value: string }>;
  /** Elevation scale (multi-layer rgba shadows). Order-preserving (matches DOC_SHADOWS). */
  shadows: Array<{ name: string; value: string }>;
  /** Typography font-family stacks. Order-preserving (matches DOC_TYPOGRAPHY). */
  typography: Array<{ name: string; value: string }>;
}

/** Which semantic colors the docs surface, in display order. */
const DOC_COLORS = [
  'primary',
  'primary-dark',
  'accent',
  'bg',
  'surface',
  'surface-raised',
  'surface-sunken',
  'dark-panel',
  'text',
  'text-secondary',
  'text-muted',
  'border',
  'border-strong',
  'success',
  'error',
  'warning',
] as const;

/** Spacing tokens the docs surface, in scale order. */
const DOC_SPACING = ['1', 'xs', '2', '3', '4', '6', '8', '12', '16'] as const;

/** Radius tokens the docs surface, in scale order. */
const DOC_RADIUS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'] as const;

/** Shadow tokens the docs surface, in elevation order. */
const DOC_SHADOWS = ['xs', 'sm', 'md', 'lg'] as const;

/** Typography font stacks the docs surface. */
const DOC_TYPOGRAPHY = ['sans', 'mono'] as const;

/** Docs label → actual CSS var key. `2xl` ships as `--radius-xxl` in tokens.css. */
const RADIUS_CSS_KEY: Record<string, string> = {
  '2xl': 'xxl',
};

/** Pulls `--name: value;` pairs out of the `:root {}` block only. */
function extractRootDeclarations(css: string): Map<string, string> {
  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\}/);
  if (!rootMatch) return new Map();

  const decls = new Map<string, string>();
  const declRegex = /--([a-z0-9-]+)\s*:\s*([^;]+?)\s*;/gi;
  let m: RegExpExecArray | null;
  while ((m = declRegex.exec(rootMatch[1])) !== null) {
    decls.set(m[1], m[2].trim());
  }
  return decls;
}

/** Resolves `var(--primitive-X)` chains to a literal value. */
function resolve(key: string, decls: Map<string, string>, seen = new Set<string>()): string {
  if (seen.has(key)) return decls.get(key) ?? '';
  seen.add(key);

  const raw = decls.get(key);
  if (!raw) return '';

  const varMatch = raw.match(/^var\(--([a-z0-9-]+)\)$/i);
  if (varMatch) return resolve(varMatch[1], decls, seen);
  return raw;
}

/** Parses tokens.css → typed TokenSet, preserving docs order. */
export function getTokens(): TokenSet {
  const decls = extractRootDeclarations(tokensCssRaw);

  const colors = DOC_COLORS.map((name) => ({
    name,
    value: resolve(`color-${name}`, decls),
  }));

  const spacing = DOC_SPACING.map((name) => ({
    name,
    value: resolve(`space-${name}`, decls),
  }));

  const radius = DOC_RADIUS.map((name) => ({
    name,
    value: resolve(`radius-${RADIUS_CSS_KEY[name] ?? name}`, decls),
  }));

  const shadows = DOC_SHADOWS.map((name) => ({
    name,
    value: resolve(`shadow-${name}`, decls),
  }));

  const typography = DOC_TYPOGRAPHY.map((name) => ({
    name,
    value: resolve(`font-${name}`, decls),
  }));

  return { colors, spacing, radius, shadows, typography };
}

/** Pads `str` on the right so the line width lines up visually. */
function pad(str: string, width: number): string {
  return str.length >= width ? str : str + ' '.repeat(width - str.length);
}

/**
 * Formats the Style Dictionary JSON block.
 * Matches the hand-formatted indentation/alignment of the previous static block.
 * Shadow + typography rows align the key only — values vary widely so padding
 * them buys nothing.
 */
export function styleDictionaryJSON(tokens: TokenSet): string {
  const colorKeyWidth = Math.max(...tokens.colors.map((c) => `"${c.name}":`.length)) + 1;
  const spacingKeyWidth = Math.max(...tokens.spacing.map((s) => `"${s.name}":`.length)) + 1;
  const radiusKeyWidth = Math.max(...tokens.radius.map((r) => `"${r.name}":`.length)) + 1;
  const shadowKeyWidth = Math.max(...tokens.shadows.map((s) => `"${s.name}":`.length)) + 1;
  const typographyKeyWidth = Math.max(...tokens.typography.map((t) => `"${t.name}":`.length)) + 1;
  const spacingValWidth = Math.max(...tokens.spacing.map((s) => `"${s.value}"`.length));
  const radiusValWidth = Math.max(...tokens.radius.map((r) => `"${r.value}"`.length));

  const colorLines = tokens.colors.map((c, i) => {
    const key = pad(`"${c.name}":`, colorKeyWidth);
    const comma = i === tokens.colors.length - 1 ? '' : ',';
    return `    ${key}{ "value": "${c.value}" }${comma}`;
  });

  const spacingLines = tokens.spacing.map((s, i) => {
    const key = pad(`"${s.name}":`, spacingKeyWidth);
    const val = pad(`"${s.value}"`, spacingValWidth);
    const comma = i === tokens.spacing.length - 1 ? '' : ',';
    return `    ${key}{ "value": ${val} }${comma}`;
  });

  const radiusLines = tokens.radius.map((r, i) => {
    const key = pad(`"${r.name}":`, radiusKeyWidth);
    const val = pad(`"${r.value}"`, radiusValWidth);
    const comma = i === tokens.radius.length - 1 ? '' : ',';
    return `    ${key}{ "value": ${val} }${comma}`;
  });

  const shadowLines = tokens.shadows.map((s, i) => {
    const key = pad(`"${s.name}":`, shadowKeyWidth);
    const comma = i === tokens.shadows.length - 1 ? '' : ',';
    return `    ${key}{ "value": "${s.value}" }${comma}`;
  });

  const typographyLines = tokens.typography.map((t, i) => {
    const key = pad(`"${t.name}":`, typographyKeyWidth);
    const comma = i === tokens.typography.length - 1 ? '' : ',';
    return `    ${key}{ "value": "${t.value}" }${comma}`;
  });

  return [
    '{',
    '  "color": {',
    ...colorLines,
    '  },',
    '  "spacing": {',
    ...spacingLines,
    '  },',
    '  "radius": {',
    ...radiusLines,
    '  },',
    '  "shadow": {',
    ...shadowLines,
    '  },',
    '  "typography": {',
    ...typographyLines,
    '  }',
    '}',
  ].join('\n');
}

/**
 * Formats the CSS custom properties block.
 * Drops `success`/`error`/`warning` from the color list (those are documented
 * above in prose) and uses `--radius-2xl` alias in the output even though the
 * CSS file ships as `--radius-xxl`.
 */
export function cssVarsSnippet(tokens: TokenSet): string {
  // Colors shown in the CSS snippet — subset of the JSON block.
  const CSS_COLORS = [
    'primary',
    'primary-dark',
    'accent',
    'bg',
    'surface',
    'surface-raised',
    'surface-sunken',
    'dark-panel',
    'text',
    'text-secondary',
    'text-muted',
    'border',
    'border-strong',
  ];
  const colorRows = tokens.colors.filter((c) => CSS_COLORS.includes(c.name));
  const colorKeyWidth = Math.max(...colorRows.map((c) => `--color-${c.name}:`.length)) + 1;
  const spacingKeyWidth = Math.max(...tokens.spacing.map((s) => `--space-${s.name}:`.length)) + 1;
  const radiusKeyWidth = Math.max(...tokens.radius.map((r) => `--radius-${r.name}:`.length)) + 1;
  const shadowKeyWidth = Math.max(...tokens.shadows.map((s) => `--shadow-${s.name}:`.length)) + 1;
  const typographyKeyWidth = Math.max(...tokens.typography.map((t) => `--font-${t.name}:`.length)) + 1;

  const colorLines = colorRows.map((c) => {
    const key = pad(`--color-${c.name}:`, colorKeyWidth);
    return `  ${key}${c.value};`;
  });

  const spacingLines = tokens.spacing.map((s) => {
    const key = pad(`--space-${s.name}:`, spacingKeyWidth);
    return `  ${key}${s.value};`;
  });

  const radiusLines = tokens.radius.map((r) => {
    const key = pad(`--radius-${r.name}:`, radiusKeyWidth);
    return `  ${key}${r.value};`;
  });

  const shadowLines = tokens.shadows.map((s) => {
    const key = pad(`--shadow-${s.name}:`, shadowKeyWidth);
    return `  ${key}${s.value};`;
  });

  const typographyLines = tokens.typography.map((t) => {
    const key = pad(`--font-${t.name}:`, typographyKeyWidth);
    return `  ${key}${t.value};`;
  });

  return [
    ':root {',
    ...colorLines,
    '',
    ...spacingLines,
    '',
    ...radiusLines,
    '',
    ...shadowLines,
    '',
    ...typographyLines,
    '}',
  ].join('\n');
}
