// Queries and formatters shared by the pages.
import { getCollection, type CollectionEntry } from "astro:content";
import CSES_TASKS from "../data/cses-tasks.json";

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

export interface CsesCategory {
    readonly name: string;
    readonly notes: readonly CollectionEntry<"cses">[];
}

/**
 * Return the CSES notes in CSES list order, grouped by category.
 */
export async function getCsesCategories(): Promise<CsesCategory[]> {
    const notes = await getCollection("cses");
    notes.sort((a, b) => a.data.order - b.data.order);
    const groups = new Map<string, CollectionEntry<"cses">[]>();
    for (const note of notes) {
        const group = groups.get(note.data.category) ?? [];
        group.push(note);
        groups.set(note.data.category, group);
    }
    return [...groups].map(([name, entries]) => ({ name, notes: entries }));
}

export interface CsesProgress {
    readonly solved: number;
    readonly total: number;
}

/**
 * Count the solved and the available CSES problems.
 *
 * @param category - Limits the count to one CSES category.
 */
export async function getCsesProgress(category?: string): Promise<CsesProgress> {
    const inScope = (item: { category: string }): boolean =>
        category === undefined || item.category === category;
    const notes = await getCollection("cses");
    return {
        solved: notes.filter((note) => inScope(note.data)).length,
        total: CSES_TASKS.filter(inScope).length,
    };
}

/**
 * Return the date label of an experience entry, such as "2026-02 – 2026-06".
 */
export function formatPeriod(data: CollectionEntry<"experience">["data"]): string {
    return data.period ?? `${data.start} – ${data.end ?? "Present"}`;
}

/**
 * Return the experience entries, newest first.
 */
export async function getExperience(): Promise<CollectionEntry<"experience">[]> {
    // Start dates use "YYYY-MM", so a string compare sorts them by time.
    const entries = await getCollection("experience");
    return entries.sort((a, b) => b.data.start.localeCompare(a.data.start));
}

/**
 * Return the URL of a task on the CSES website.
 */
export function csesTaskUrl(taskId: number): string {
    return `https://cses.fi/problemset/task/${taskId}`;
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
