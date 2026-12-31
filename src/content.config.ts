import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    titleEs: z.string().optional(),
    description: z.string(),
    descriptionEs: z.string().optional(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    photos: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { blog };
