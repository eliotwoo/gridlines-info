import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: add a .md file to src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Projects / case studies: add a .md file to src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    services: z.array(z.string()).default([]),
    url: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

// Restaurant templates: add a .md file to src/content/templates/
const templates = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/templates' }),
  schema: z.object({
    name: z.string(),
    style: z.string(), // short style label, e.g. "Bold & modern"
    bestFor: z.string(), // e.g. "Noodle bars, quick takeaway"
    colours: z.array(z.string()).min(2).max(3), // hex: [background, accent, text]
    image: z.string().optional(), // e.g. /images/templates/dim-sum.jpg
    preview: z.string().url().optional(), // live demo link
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, templates };
