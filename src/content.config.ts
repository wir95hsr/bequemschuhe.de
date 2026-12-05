import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const ratgeber = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ratgeber' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    cluster: z.enum([
      'fusskrankheiten',
      'tragen-einlaufen',
      'beruf-alltag',
      'materialien-qualitaet',
      'marken-kaufberatung',
    ]),
    clusterLabel: z.string(),
    readingTime: z.string(),
    zaqqModel: z.string(),
    zaqqReason: z.string(),
    zaqqUrl: z.string().url(),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

export const collections = { ratgeber };
