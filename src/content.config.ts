import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { palettes } from './data/palettes';

/** Lokale Datei unter public/ (z. B. /demos/orbit.html) oder eine HTTPS-Adresse. */
const link = z.string().refine((value) => value.startsWith('/') || value.startsWith('https://'), {
  message: 'Erwartet einen Pfad wie /demos/orbit.html oder eine https://-Adresse',
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z.string(),
      order: z.number().int(),
      tools: z.array(z.string()).min(1),
      /** Vorschaubild, ausgelegt auf 1370 × 945 Pixel. */
      image: image(),
      /** Hochformat für Smartphones, ausgelegt auf 1170 × 1560 Pixel. */
      imageMobile: image().optional(),
      demo: link,
      /** Farbpaar der Projektfläche. */
      palette: z.enum(palettes),
      source: link.optional(),
      /** Markiert Beispielinhalte, bis eigene Projekte eingetragen sind. */
      sample: z.boolean().default(false),
    }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    order: z.number().int(),
    sample: z.boolean().default(false),
  }),
});

const tools = defineCollection({
  loader: file('src/content/tools.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().int(),
      /** Gruppen erscheinen in der Reihenfolge ihres ersten Auftretens. */
      group: z.string(),
      logo: image(),
      note: z.string().optional(),
      /** Dunkle Logos im dunklen Farbschema invertieren oder weiß färben. */
      darkLogo: z.enum(['invert', 'white']).optional(),
    }),
});

const learning = defineCollection({
  loader: file('src/content/learning.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().int(),
      logo: image(),
      focus: z.string(),
      url: z.url(),
      /** Optisch größeres Logo, z. B. für Wortmarken. */
      wideLogo: z.boolean().default(false),
    }),
});

export const collections = { projects, journal, tools, learning };
