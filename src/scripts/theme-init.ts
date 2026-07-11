/**
 * Theme init — runs inline in <head> before first paint, and re-runs
 * on every Astro view-transition swap to survive page navigation.
 *
 * Why inline: Astro prerenders pages statically, so we need to set
 * `html.dark` *before* the browser paints, otherwise the theme flashes
 * on first load (FOUC).
 *
 * Why `astro:after-swap`: with <ClientRouter /> enabled, each cross-
 * document navigation re-renders the head. Without re-applying the
 * stored theme on swap, dark mode visibly resets to light between
 * pages (the user has to toggle again on every navigation).
 *
 * Priority:
 *   1. localStorage.theme ("light" | "dark") — user explicit choice
 *   2. default → light
 *
 * Note: we intentionally do NOT follow `prefers-color-scheme`. This is
 * a docs site for a light-themed kiosk product — light is the canonical
 * first impression. Dark remains available via the toggle.
 *
 * This file is imported as a raw string by BaseLayout and injected
 * via `<script is:inline>` so Astro does not defer it.
 */

export const themeInitScript = `
(() => {
  function apply() {
    try {
      var stored = localStorage.getItem('theme');
      document.documentElement.classList.toggle('dark', stored === 'dark');
    } catch (e) { /* localStorage may be blocked */ }
  }
  apply();
  // Re-apply after each Astro view-transition swap. Idempotent.
  document.addEventListener('astro:after-swap', apply);
})();
`.trim();
