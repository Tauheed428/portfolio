import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
    schema: ({ image }) => z.object({
    title: z.string(),
    outcome: z.string(),
    category: z.enum(['Web', 'Mobile', 'AI/Automation']),
    status: z.enum(['Live', 'In Progress', 'Archived']),
    liveUrl: z.url(),
    repoUrl: z.url(),
    featured: z.boolean(),
    order: z.number(),
        cover: image().optional(),
  }),
});

export const collections = { projects };