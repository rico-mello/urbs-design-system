/**
 * URBS Design System — shell i18n dictionary + locale helpers.
 *
 * Scope is deliberately tiny (D2 spec, sessão-20 §5): only strings that
 * live INSIDE shared shell/docs components (TopBar, Sidebar, MobileDrawer,
 * ThemeToggle, CodeBlock, ColorTile, ComponentPreview, PageHeader,
 * DocsLayout footer). Page content is NOT keyed here — PT pages are full
 * translated copies under src/pages/pt-br/ and pass their own copy as
 * props. Token names, hex values, TS types and code samples are never
 * translated.
 */

export type Locale = 'en' | 'pt-br';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: Locale[] = ['en', 'pt-br'];

/** BCP-47 form used in html[lang] and hreflang attributes. */
export const LANG_TAG: Record<Locale, string> = {
  en: 'en',
  'pt-br': 'pt-BR',
};

/** hreflang values for the reciprocal alternate links (D2 spec trio). */
export const HREFLANG: Record<Locale, string> = {
  en: 'en-GB',
  'pt-br': 'pt-BR',
};

/** Language-matched portfolio link (mirrors case-04 → /pt-br/ CTA policy). */
export const PORTFOLIO_URL: Record<Locale, string> = {
  en: 'https://ricomello.design',
  'pt-br': 'https://ricomello.design/pt',
};

export const ui = {
  en: {
    'topbar.openMenu': 'Open menu',
    'topbar.home': 'URBS Design System: home',
    'topbar.portfolio': 'Author portfolio (opens new tab)',
    'topbar.github': 'GitHub repository',
    'topbar.languages': 'Language',
    'theme.toggle': 'Toggle theme',
    'drawer.menu': 'Menu',
    'drawer.close': 'Close menu',
    'drawer.nav': 'Navigation menu',
    'sidebar.nav': 'Main navigation',
    'breadcrumb.nav': 'Breadcrumb',
    'preview.switchSurface': 'switch app surface',
    'colortile.copy': 'Copy',
    'colortile.copied': 'Copied',
    'codeblock.copy': 'Copy',
    'codeblock.copied': 'Copied!',
    'codeblock.copyCode': 'Copy code',
    'codeblock.region': 'Code sample',
    'props.prop': 'Prop',
    'props.type': 'Type',
    'props.default': 'Default',
    'props.description': 'Description',
    'props.descShort': 'Desc',
    'props.required': 'required',
    'footer.plate': 'URBS Design System · Curitiba 2026 · Built with Astro 5 + Tailwind 4',
  },
  'pt-br': {
    'topbar.openMenu': 'Abrir menu',
    'topbar.home': 'URBS Design System: início',
    'topbar.portfolio': 'Portfólio do autor (abre em nova aba)',
    'topbar.github': 'Repositório no GitHub',
    'topbar.languages': 'Idioma',
    'theme.toggle': 'Alternar tema',
    'drawer.menu': 'Menu',
    'drawer.close': 'Fechar menu',
    'drawer.nav': 'Menu de navegação',
    'sidebar.nav': 'Navegação principal',
    'breadcrumb.nav': 'Trilha de navegação',
    'preview.switchSurface': 'alternar superfície do app',
    'colortile.copy': 'Copiar',
    'colortile.copied': 'Copiado',
    'codeblock.copy': 'Copiar',
    'codeblock.copied': 'Copiado!',
    'codeblock.copyCode': 'Copiar código',
    'codeblock.region': 'Exemplo de código',
    'props.prop': 'Prop',
    'props.type': 'Tipo',
    'props.default': 'Padrão',
    'props.description': 'Descrição',
    'props.descShort': 'Desc',
    'props.required': 'obrigatório',
    'footer.plate': 'URBS Design System · Curitiba 2026 · Feito com Astro 5 + Tailwind 4',
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

/**
 * Narrow Astro.currentLocale (string | undefined) to a known Locale.
 * Undefined happens on routes outside the i18n tree (e.g. 404) — fall
 * back to the default locale.
 */
export function resolveLocale(current: string | undefined): Locale {
  return current === 'pt-br' ? 'pt-br' : DEFAULT_LOCALE;
}

/** Per-request translator: `const t = useTranslations(locale)`. */
export function useTranslations(locale: Locale) {
  return function t(key: UiKey): string {
    return ui[locale][key] ?? ui[DEFAULT_LOCALE][key];
  };
}

/**
 * Locale-agnostic form of a pathname: strips the /pt-br prefix so the
 * same page can be addressed in any locale.
 */
export function basePath(pathname: string): string {
  const stripped = pathname.replace(/^\/pt-br(\/|$)/, '/');
  return stripped === '' ? '/' : stripped;
}

/**
 * Path for `pathname`'s counterpart in `target` locale. Mirrors the
 * routing config (prefixDefaultLocale: false): EN unprefixed, PT under
 * /pt-br. Trailing-slash-free except the roots, matching served URLs.
 */
export function localePath(pathname: string, target: Locale): string {
  const base = basePath(pathname).replace(/\/$/, '') || '/';
  if (target === 'en') return base;
  return base === '/' ? '/pt-br/' : `/pt-br${base}`;
}
