// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createHash } from 'node:crypto';
import { loadEnv } from 'vite';
import { colorSchemeScript } from './src/scripts/color-scheme-inline.mjs';

// Trage die öffentliche Adresse in `.env` ein (siehe `.env.example`).
// Ohne SITE_URL entstehen keine Canonical-Links, keine Sitemap und keine absolute OG-Bild-URL.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

/**
 * Variable Schriften als WOFF2 (Latin-Subset) in src/assets/fonts. Astro erzeugt daraus @font-face,
 * Preload-Links und metrisch angepasste Fallbacks gegen Layout-Verschiebungen.
 * @param {{ name: string; cssVariable: `--${string}`; file: string; weight: string; stretch?: string }} family
 */
const localFont = ({ name, cssVariable, file, weight, stretch }) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks: ['Arial', 'sans-serif'],
  options: {
    variants: /** @type {[{ src: [string]; weight: string; style: 'normal'; stretch?: string }]} */ ([
      { src: [`./src/assets/fonts/${file}.woff2`], weight, style: 'normal', ...(stretch && { stretch }) },
    ]),
  },
});

export default defineConfig({
  site: SITE_URL || undefined,
  trailingSlash: 'ignore',
  // Shiki setzt Inline-Styles, die mit der CSP kollidieren. Prism arbeitet mit Klassen.
  markdown: { syntaxHighlight: 'prism' },
  integrations: SITE_URL ? [sitemap()] : [],
  fonts: [
    localFont({
      name: 'Anybody',
      cssVariable: '--font-display',
      file: 'anybody-variable',
      weight: '100 900',
      stretch: '50% 150%',
    }),
    localFont({
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-body',
      file: 'atkinson-next-variable',
      weight: '200 800',
    }),
  ],
  security: {
    csp: {
      // Astro hasht seine eigenen Skripte und Styles. Das Inline-Skript für Farbschema und Farbpaar kommt hier dazu.
      scriptDirective: {
        hashes: [`sha256-${createHash('sha256').update(colorSchemeScript).digest('base64')}`],
      },
    },
  },
});
