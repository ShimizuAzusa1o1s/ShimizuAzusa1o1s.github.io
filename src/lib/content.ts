// Queries and formatters shared by the pages.
import { getCollection, type CollectionEntry } from "astro:content";

/**
 * Return the published notes, newest first.
 */
export async function getPublishedNotes(): Promise<CollectionEntry<"notes">[]> {
    // Show drafts in `astro dev`, so a draft can be previewed before it goes live.
    const notes = await getCollection(
        "notes",
        (note) => import.meta.env.DEV || !note.data.draft,
    );
    return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Return all projects, newest first.
 */
export async function getProjects(): Promise<CollectionEntry<"projects">[]> {
    const projects = await getCollection("projects");
    return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Count the notes for each tag, sorted by tag name.
 */
export function countTags(
    notes: readonly CollectionEntry<"notes">[],
): [tag: string, count: number][] {
    const counts = new Map<string, number>();
    for (const note of notes) {
        for (const tag of note.data.tags) {
            counts.set(tag, (counts.get(tag) ?? 0) + 1);
        }
    }
    return [...counts.entries()].sort(([a], [b]) => a.localeCompare(b));
}

/**
 * Format a date as "2026-12-09", so dates sort and scan the same way everywhere.
 */
export function formatDate(date: Date): string {
    return date.toISOString().slice(0, 10);
}
