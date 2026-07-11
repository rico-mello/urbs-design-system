/**
 * URBS Design System — Multi-page navigation config
 *
 * Foundations + Components live in dedicated routes. Layouts and the
 * token export are still anchors on the landing for now (move in B3).
 *
 * Sidebar resolves active state by:
 *   - Path match (Astro.url.pathname === item.href) for /foundations/*
 *     and /components/*
 *   - Anchor scroll-spy on the landing for items starting with "/#"
 */

export interface NavItem {
  label: string;
  /** Either a path ("/foundations/colors") or a landing anchor ("/#layouts"). */
  href: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const nav: NavGroup[] = [
  {
    label: 'Foundation',
    items: [
      { label: 'Overview',         href: '/' },
      { label: 'Colors',           href: '/foundations/colors' },
      { label: 'Typography',       href: '/foundations/typography' },
      { label: 'Spacing',          href: '/foundations/spacing' },
      { label: 'Radius & Borders', href: '/foundations/radius' },
      { label: 'Shadows',          href: '/foundations/shadows' },
    ],
  },
  {
    label: 'Assets',
    items: [
      { label: 'Iconography', href: '/foundations/iconography' },
    ],
  },
  {
    label: 'Components',
    items: [
      { label: 'Buttons',           href: '/components/buttons' },
      { label: 'TopBar',            href: '/components/topbar' },
      { label: 'Balance Pill',      href: '/components/balance-pill' },
      { label: 'Cards',             href: '/components/cards' },
      { label: 'Numpad',            href: '/components/numpad' },
      { label: 'Processing',        href: '/components/processing' },
      { label: 'Transaction Feed',  href: '/components/transactions' },
      { label: 'Language Buttons',  href: '/components/language' },
    ],
  },
  {
    label: 'Resources',
    items: [
      { label: 'Layouts',      href: '/resources/layouts' },
      { label: 'Token Export', href: '/resources/tokens' },
      { label: 'Methodology',  href: '/resources/methodology' },
      { label: 'Changelog',    href: '/resources/changelog' },
    ],
  },
];
