// Content collections: notes and projects are Markdown files, experience is one YAML
// list, and CSES notes come from a separate folder.
import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { csesLoader } from "./lib/cses-loader";

const notes = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: z.object({
        title: z.string(),
        summary: z.string(),
        date: z.coerce.date(),
        stack: z.array(z.string()).default([]),
        repo: z.url().optional(),
        demo: z.url().optional(),
        featured: z.boolean().default(false),
    }),
});

const experience = defineCollection({
    loader: file("./src/content/experience.yaml"),
    schema: z.object({
        kind: z.enum(["education", "work", "research", "leadership"]),
        role: z.string(),
        organization: z.string(),
        start: z.string(),
        // An empty end date means the position is current.
        end: z.string().optional(),
        // A label that replaces the date range, such as "Admitted · starts Sep 2027".
        period: z.string().optional(),
        location: z.string().optional(),
        highlights: z.array(z.string()).default([]),
    }),
});

// CI checks out the CSES repository into ./cses and sets CSES_DIR. Locally the CSES
// folder sits next to the site, so the default is ../cses.
const cses = defineCollection({
    loader: csesLoader(process.env.CSES_DIR ?? "../cses"),
    schema: z.object({
        title: z.string(),
        taskId: z.number().int().optional(),
        category: z.string(),
        order: z.number(),
        language: z.string(),
        hasNotes: z.boolean(),
    }),
});

export const collections = { notes, projects, experience, cses };
