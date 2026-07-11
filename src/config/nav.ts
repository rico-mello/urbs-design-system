/**
 * URBS Design System — Multi-page navigation config
 *
 * Single source of truth for the sidebar/drawer tree, in both locales.
 * `href` is the canonical EN path; `getNav(locale)` resolves labels and
 * prefixes hrefs for PT (/pt-br/...), so consumers never build locale
 * paths by hand.
 *
 * Sidebar resolves active state by path match (Astro.url.pathname ===
 * item.href) in whichever locale the tree was resolved for.
 *
 * Label policy (D2 spec): faithful PT-BR, UX/DS terms stay in English —
 * component names (TopBar, Balance Pill, Numpad…) and token vocabulary
 * (Foundation, Assets, Layouts, Changelog) are not translated.
 */

import { type Locale, localePath } from '../i18n/ui';

interface NavItemSource {
  /** EN label (default locale). */
  label: string;
  /** PT-BR label. */
  labelPt: string;
  /** Canonical EN path ("/foundations/colors"). */
  href: string;
}

interface NavGroupSource {
  label: string;
  labelPt: string;
  items: NavItemSource[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

const navSource: NavGroupSource[] = [
  {
    label: 'Foundation',
    labelPt: 'Foundation',
    items: [
      { label: 'Overview',         labelPt: 'Visão geral',     href: '/' },
      { label: 'Colors',           labelPt: 'Cores',           href: '/foundations/colors' },
      { label: 'Typography',       labelPt: 'Tipografia',      href: '/foundations/typography' },
      { label: 'Spacing',          labelPt: 'Espaçamento',     href: '/foundations/spacing' },
      { label: 'Radius & Borders', labelPt: 'Radius & Bordas', href: '/foundations/radius' },
      { label: 'Shadows',          labelPt: 'Sombras',         href: '/foundations/shadows' },
    ],
  },
  {
    label: 'Assets',
    labelPt: 'Assets',
    items: [
      { label: 'Iconography', labelPt: 'Iconografia', href: '/foundations/iconography' },
    ],
  },
  {
    label: 'Components',
    labelPt: 'Componentes',
    items: [
      { label: 'Buttons',           labelPt: 'Botões',              href: '/components/buttons' },
      { label: 'TopBar',            labelPt: 'TopBar',              href: '/components/topbar' },
      { label: 'Balance Pill',      labelPt: 'Balance Pill',        href: '/components/balance-pill' },
      { label: 'Cards',             labelPt: 'Cards',               href: '/components/cards' },
      { label: 'Numpad',            labelPt: 'Numpad',              href: '/components/numpad' },
      { label: 'Processing',        labelPt: 'Processing',          href: '/components/processing' },
      { label: 'Transaction Feed',  labelPt: 'Feed de Transações',  href: '/components/transactions' },
      { label: 'Language Buttons',  labelPt: 'Botões de Idioma',    href: '/components/language' },
    ],
  },
  {
    label: 'Resources',
    labelPt: 'Recursos',
    items: [
      { label: 'Layouts',      labelPt: 'Layouts',              href: '/resources/layouts' },
      { label: 'Token Export', labelPt: 'Exportação de Tokens', href: '/resources/tokens' },
      { label: 'Methodology',  labelPt: 'Metodologia',          href: '/resources/methodology' },
      { label: 'Changelog',    labelPt: 'Changelog',            href: '/resources/changelog' },
    ],
  },
];

/** Navigation tree resolved for one locale: labels picked, hrefs prefixed. */
export function getNav(locale: Locale): NavGroup[] {
  return navSource.map((group) => ({
    label: locale === 'pt-br' ? group.labelPt : group.label,
    items: group.items.map((item) => ({
      label: locale === 'pt-br' ? item.labelPt : item.label,
      href: localePath(item.href, locale),
    })),
  }));
}
