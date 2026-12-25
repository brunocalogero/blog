import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    about: defineCollection({
      type: 'page',
      source: 'about/*.md',
    }),
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        created_at: z.string(),
        created_by: z.string(),
        tags: z.array(z.string()),
      }),
    }),
  },
})
