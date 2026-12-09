// Astro content loader that reads CSES solution notes from a folder outside the site.
//
// Expected layout of the CSES folder:
//   <category-folder>/<NN>-<slug>/problem.md   Problem statement, first line "# ... - Title"
//   <category-folder>/<NN>-<slug>/notes.md     Optional explanation of the approach
//   <category-folder>/<NN>-<slug>/solution.*   Solution code, such as solution.py
// A problem folder without a non-empty problem.md or a solution file is skipped, so
// unfinished problems stay off the site.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Loader } from "astro/loaders";
import CSES_TASKS from "../data/cses-tasks.json";

interface CsesTask {
    readonly id: number;
    readonly title: string;
    readonly category: string;
}

interface SolutionLanguage {
    readonly name: string;
    readonly fence: string;
}

const LANGUAGES: Readonly<Record<string, SolutionLanguage>> = {
    ".py": { name: "Python", fence: "python" },
    ".cpp": { name: "C++", fence: "cpp" },
    ".cc": { name: "C++", fence: "cpp" },
    ".c": { name: "C", fence: "c" },
    ".java": { name: "Java", fence: "java" },
    ".rs": { name: "Rust", fence: "rust" },
    ".go": { name: "Go", fence: "go" },
};

const PROBLEM_FOLDER = /^(\d+)-([a-z0-9-]+)$/;

// Index the tasks by lowercase title. `order` keeps the CSES list order for sorting.
const TASKS_BY_TITLE = new Map(
    (CSES_TASKS as readonly CsesTask[]).map((task, order) => [
        task.title.toLowerCase(),
        { ...task, order },
    ]),
);

/**
 * Turn a slug such as "weird-algorithm" into a title such as "Weird Algorithm".
 */
function titleFromSlug(slug: string): string {
    return slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

/**
 * Split problem.md into the problem title and the statement body.
 *
 * The first heading has the form "# Introductory Problem #01 - Weird Algorithm", so
 * the title is the text after the last " - ".
 */
function splitProblem(markdown: string, slug: string): { title: string; body: string } {
    const lines = markdown.split("\n");
    const headingIndex = lines.findIndex((line) => line.startsWith("# "));
    if (headingIndex === -1) {
        return { title: titleFromSlug(slug), body: markdown };
    }
    const heading = lines[headingIndex]?.slice(2).trim() ?? "";
    const title = heading.split(" - ").at(-1)?.trim() || titleFromSlug(slug);
    lines.splice(headingIndex, 1);
    return { title, body: lines.join("\n").trim() };
}

/**
 * Read a file, or return undefined if it does not exist.
 */
async function readOptional(file: string): Promise<string | undefined> {
    try {
        return await readFile(file, "utf8");
    } catch {
        return undefined;
    }
}

/**
 * List the names of the subfolders of a folder, without hidden folders.
 */
async function listFolders(folder: string): Promise<string[]> {
    const entries = await readdir(folder, { withFileTypes: true });
    return entries
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
        .map((entry) => entry.name)
        .sort();
}

/**
 * Load the CSES notes in `dir` into a content collection.
 *
 * @param dir - The CSES folder, relative to the project root or absolute.
 */
export function csesLoader(dir: string): Loader {
    return {
        name: "cses-loader",
        load: async ({ config, store, logger, parseData, renderMarkdown, watcher }) => {
            const root = path.resolve(fileURLToPath(config.root), dir);

            const sync = async (): Promise<void> => {
                let categories: string[];
                try {
                    categories = await listFolders(root);
                } catch {
                    // The site still builds without the CSES folder, with no CSES notes.
                    logger.warn(
                        `CSES folder not found at ${root}. Skipping CSES notes.`,
                    );
                    store.clear();
                    return;
                }

                store.clear();
                for (const categoryFolder of categories) {
                    const categoryPath = path.join(root, categoryFolder);
                    for (const problemFolder of await listFolders(categoryPath)) {
                        const match = PROBLEM_FOLDER.exec(problemFolder);
                        if (!match) continue;
                        const [, number = "0", slug = problemFolder] = match;
                        const problemPath = path.join(categoryPath, problemFolder);

                        const problem = (
                            await readOptional(path.join(problemPath, "problem.md"))
                        )?.trim();
                        const files = await readdir(problemPath);
                        const solutionFile = files.find(
                            (file) =>
                                file.startsWith("solution.") &&
                                path.extname(file) in LANGUAGES,
                        );
                        if (!problem || !solutionFile) continue;

                        const language = LANGUAGES[path.extname(solutionFile)];
                        const code = await readFile(
                            path.join(problemPath, solutionFile),
                            "utf8",
                        );
                        const notes = (
                            await readOptional(path.join(problemPath, "notes.md"))
                        )?.trim();
                        const { title, body } = splitProblem(problem, slug);
                        const task = TASKS_BY_TITLE.get(title.toLowerCase());
                        if (!task) {
                            logger.warn(`No CSES task is named "${title}".`);
                        }

                        const sections = [
                            body,
                            notes ? `## Approach\n\n${notes}` : "",
                            `## Solution\n\n\`\`\`${language?.fence ?? ""}\n${code.trimEnd()}\n\`\`\``,
                        ];
                        const markdown = sections.filter(Boolean).join("\n\n");

                        if (store.has(slug)) {
                            logger.warn(`Two CSES notes use the slug "${slug}".`);
                        }
                        const data = await parseData({
                            id: slug,
                            data: {
                                title,
                                taskId: task?.id,
                                category:
                                    task?.category ?? titleFromSlug(categoryFolder),
                                // Unknown tasks sort after all known ones.
                                order: task?.order ?? 100_000 + Number(number),
                                language: language?.name ?? "Unknown",
                                hasNotes: Boolean(notes),
                            },
                        });
                        store.set({
                            id: slug,
                            data,
                            body: markdown,
                            rendered: await renderMarkdown(markdown),
                        });
                    }
                }
            };

            await sync();

            // In `astro dev`, reload the notes when a file in the CSES folder changes.
            if (watcher) {
                watcher.add(root);
                watcher.on("all", (_event, changed) => {
                    if (changed.startsWith(root)) {
                        sync().catch((error: unknown) => {
                            logger.error(`CSES reload failed: ${String(error)}`);
                        });
                    }
                });
            }
        },
    };
}
