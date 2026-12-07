import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    consequence: z.string(),
    date: z.coerce.date(),
    topic: z.enum(['finanzas', 'comercio', 'politica', 'ia', 'coyuntura']),
    lang: z.enum(['es', 'en']),
    /** Shared id that pairs the ES and EN versions of one post. */
    key: z.string(),
    slug: z.string(),
    image: z.object({ src: z.string(), alt: z.string(), caption: z.string().optional(), credit: z.string().url().optional(), creditLabel: z.string().optional() }).optional(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url(), outlet: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
