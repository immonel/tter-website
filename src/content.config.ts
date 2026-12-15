import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per page and language: src/content/pages/<fi|en|sv>/<home|apply|payout|about|accessibility>.md
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  // title: the page heading. notice: an optional bold line shown at the very top, above the form buttons.
  schema: z.object({ title: z.string(), notice: z.string().optional() }),
});

export const collections = { pages };
