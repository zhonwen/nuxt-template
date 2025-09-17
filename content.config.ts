// content.config.ts
import { defineCollection, defineContentConfig, z } from '@nuxt/content'
 
export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '*.md',
      schema: z.object({
        title: z.string(),
        date: z.string(),
        type: z.string(),
        description: z.string().optional(),
        subTitle: z.string().optional()
      })
    })
  }
})