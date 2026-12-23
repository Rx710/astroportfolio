// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createHash } from 'node:crypto';
import { loadEnv } from 'vite';
import { colorSchemeScript } from './src/scripts/color-scheme-inline.mjs';

// Trage die öffentliche Adresse in `.env` ein (siehe `.env.example`).
// Ohne SITE_URL entstehen keine Canonical-Links, keine Sitemap und keine absolute OG-Bild-URL.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

/** @typedef {{ src: [string]; weight: number; style: 'normal' }} Variant */

/**
 * Schriften liegen als WOFF2 (Latin-Subset) in src/assets/fonts. Astro erzeugt daraus @font-face,
 * Preload-Links und metrisch angepasste Fallbacks gegen Layout-Verschiebungen.
 * @param {{ name: string; cssVariable: `--${string}`; fallbacks: string[]; files: [file: string, weight: number][] }} family
 */
const localFont = ({ name, cssVariable, fallbacks, files }) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks,
  options: {
    variants: /** @type {[Variant, ...Variant[]]} */ (
      files.map(([file, weight]) => ({ src: [`./src/assets/fonts/${file}.woff2`], weight, style: 'normal' }))
    ),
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
      name: 'Anton',
      cssVariable: '--font-display',
      fallbacks: ['Impact', 'sans-serif'],
      files: [['anton-400', 400]],
    }),
    localFont({
      name: 'DM Sans',
      cssVariable: '--font-body',
      fallbacks: ['Arial', 'sans-serif'],
      files: [
        ['dmsans-400', 400],
        ['dmsans-500', 500],
        ['dmsans-700', 700],
      ],
    }),
    localFont({
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      files: [['ibmplexmono-400', 400]],
    }),
  ],
  security: {
    csp: {
      // Astro hasht seine eigenen Skripte und Styles. Das Inline-Skript für das Farbschema kommt hier dazu.
      scriptDirective: {
        hashes: [`sha256-${createHash('sha256').update(colorSchemeScript).digest('base64')}`],
      },
    },
  },
});
