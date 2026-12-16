import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { INK, readable } from './lib/contrast';
import { iconNames } from './lib/icons';

const hex = z.string().regex(/^#[0-9a-f]{6}$/i, 'Use a six-digit hex colour such as "#fcb100"');

const range = z
  .object({ min: z.number().positive(), max: z.number().positive() })
  .refine((r) => r.max >= r.min, 'max must not be smaller than min');

/** `file` is a filename inside src/images/<programme slug>/. A placeholder shows until it exists. */
const photo = z.object({ file: z.string(), alt: z.string().min(1) });

/** One file per programme. The filename is the public URL and is printed on flyers: never rename one. */
const programmes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/programmes' }),
  schema: z.object({
    name: z.string(),
    subtitle: z.string(),
    tagline: z.string(),
    summary: z.string().max(160),
    theme: z.string(),
    order: z.number(),
    ages: range,
    durationHours: range,
    minGroup: z.number().int().positive(),
    /** Shown as written, e.g. "$NN per child". Anything starting with TODO shows as a dashed box. */
    price: z.string(),
    /**
     * main: button fill. Buttons get white or charcoal text, whichever is readable.
     * text: headings and icons. Only needed when main is too light to read on white.
     * highlight: chips and icon circles, always behind charcoal text.
     */
    accent: z
      .object({ main: hex, text: hex.optional(), highlight: hex })
      .refine((a) => readable(a.main, '#ffffff') || readable(a.main, INK), 'main: neither white nor charcoal text is readable on it')
      .refine((a) => readable(a.text ?? a.main, '#ffffff'), 'Too light for text on white: add a darker accent.text')
      .refine((a) => readable(a.highlight, INK), 'highlight: too dark for charcoal text'),
    /** The full flyer, shown uncropped on the programme page. */
    poster: photo.optional(),
    hero: photo,
    projects: z.array(photo.extend({ title: z.string() })).min(1),
    outcomes: z.array(z.object({ icon: z.enum(iconNames), text: z.string() })).min(1),
    /** Workshop photos. The first six show on the home page; the programme page shows them all. */
    gallery: z.array(photo).min(1),
    logistics: z.object({ weBring: z.array(z.string()), venueProvides: z.array(z.string()) }),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
});

export const collections = { programmes };
