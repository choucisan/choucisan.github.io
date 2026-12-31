import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const motifEnum = z.string().optional();

const publications = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/publications',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '')
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    venue: z.string(),
    authors: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    image: z.string(),
    paperUrl: z.string().url().optional(),
    codeUrl: z.string().url().optional(),
    huggingfaceUrl: z.string().url().optional(),
    modelscopeUrl: z.string().url().optional(),
    paperSite: z.string().optional(),
    draft: z.boolean().default(false)
  })
});

const collectionItems = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/collections',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '')
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    platform: z.string(),
    tags: z.array(z.string()).default([]),
    image: z.string(),
    githubUrl: z.string().url().optional(),
    huggingfaceUrl: z.string().url().optional(),
    modelscopeUrl: z.string().url().optional(),
    bilibiliUrl: z.string().url().optional(),
    exampleUrl: z.string().url().optional(),
    motif: motifEnum,
    draft: z.boolean().default(false)
  })
});

const workshopItems = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/workshops',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '')
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    platform: z.string(),
    tags: z.array(z.string()).default([]),
    image: z.string(),
    githubUrl: z.string().url().optional(),
    huggingfaceUrl: z.string().url().optional(),
    modelscopeUrl: z.string().url().optional(),
    bilibiliUrl: z.string().url().optional(),
    motif: motifEnum,
    draft: z.boolean().default(false)
  })
});

const blogs = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/blogs',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, '')
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    image: z.string(),
    motif: motifEnum,
    draft: z.boolean().default(false)
  })
});

export const collections = { publications, collections: collectionItems, workshops: workshopItems, blogs };
