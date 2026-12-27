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
        // "index" is only for the home page. Notes are concept, tool or cheatsheet.
        type: z.enum(["concept", "tool", "cheatsheet", "index"]),
        category: z.string(),
        // draft: complete draft. stub: short placeholder. reviewed: set only by the owner.
        status: z.enum(["draft", "stub", "reviewed"]),
        // Only notes the reader cannot follow this note without. Most notes have none. Titles, aliases or file names.
        prerequisites: z.array(z.string()).default([]),
        tags: z.array(z.string()).default([]),
        aliases: z.array(z.string()).default([]),
        // Phrases that other notes link to this note automatically, on their first plain mention.
        // Keep only unambiguous phrases: "mean" or "model" would link in the wrong places.
        autolink: z.array(z.string()).default([]),
      }),
    }),
  }),
}
