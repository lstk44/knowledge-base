import { defineCollection } from "astro:content"
import { docsLoader } from "@astrojs/starlight/loaders"
import { docsSchema } from "@astrojs/starlight/schema"
import { z } from "astro/zod"

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        description: z.string(),
        type: z.enum(["concept", "tool", "cheatsheet", "index"]),
        category: z.string(),
        status: z.enum(["draft", "reviewed"]),
        tags: z.array(z.string()).default([]),
        aliases: z.array(z.string()).default([]),
      }),
    }),
  }),
}
