import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const programs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/programs' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    tagline: z.string(),
    audience: z.string(),
    schedule: z.string().optional(),
    howItWorks: z.string(),
    outcomes: z.array(z.string()),
    howToParticipate: z.string(),
    video: z.string().optional(),
    videoPoster: z.string().optional(),
    videoWidth: z.number().optional(),
    videoHeight: z.number().optional(),
    videoOrientation: z.enum(['portrait', 'landscape']).optional(),
    videoCredit: z.string().optional(),
    videoTranscriptSummary: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(true),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    displayDate: z.string(),
    status: z.enum(['upcoming', 'past']),
    featured: z.boolean().default(false),
    location: z.string(),
    partner: z.string().optional(),
    impactSummary: z.string().optional(),
    volunteerInfo: z.string().optional(),
    video: z.string().optional(),
    videoPoster: z.string().optional(),
    videoWidth: z.number().optional(),
    videoHeight: z.number().optional(),
    videoOrientation: z.enum(['portrait', 'landscape']).optional(),
    videoCredit: z.string().optional(),
    videoTranscriptSummary: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const values = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/values' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    statement: z.string(),
    video: z.string().optional(),
    videoPoster: z.string().optional(),
    videoWidth: z.number().optional(),
    videoHeight: z.number().optional(),
    videoOrientation: z.enum(['portrait', 'landscape']).optional(),
    videoCredit: z.string().optional(),
    videoTranscriptSummary: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    author: z.string(),
    category: z.string(),
    summary: z.string(),
    youtubeUrl: z.string().optional(),
    youtubeTitle: z.string().optional(),
    youtubeAuthor: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    lastUpdated: z.string(),
    summary: z.string(),
  }),
});

export const collections = {
  programs,
  events,
  values,
  news,
  legal,
};
