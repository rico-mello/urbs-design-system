// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://urbs-ds.ricomello.design',
  // Native i18n, minimal (D2 spec): EN keeps its 19 unprefixed URLs
  // (acceptance criterion), PT lives under /pt-br as physical pages in
  // src/pages/pt-br/. No fallback routing — every PT page is authored.
  i18n: {
    locales: ['en', 'pt-br'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // Emits reciprocal xhtml:link alternates per URL in the sitemap.
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-GB',
          'pt-br': 'pt-BR',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  server: {
    port: 4321,
  },
});
