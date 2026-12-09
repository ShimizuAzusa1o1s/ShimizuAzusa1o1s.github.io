// Fetch the public CSES task list and save it as src/data/cses-tasks.json.
// The CSES loader uses this list to find the task ID and category of each note.
// Run it again when CSES adds problems: `npm run fetch:cses-tasks`.
import { writeFile } from "node:fs/promises";

const LIST_URL = "https://cses.fi/problemset/list/";
const OUTPUT = new URL("../src/data/cses-tasks.json", import.meta.url);

const response = await fetch(LIST_URL);
if (!response.ok) {
    throw new Error(`GET ${LIST_URL} failed with status ${response.status}`);
}
const html = await response.text();

// The page lists each category as an <h2>, followed by links to its tasks.
const TOKEN = /<h2>([^<]+)<\/h2>|href="\/problemset\/task\/(\d+)\/?">([^<]+)</g;
const tasks = [];
let category = "";
for (const match of html.matchAll(TOKEN)) {
    if (match[1] !== undefined) {
        category = match[1].trim();
    } else if (match[2] !== undefined && match[3] !== undefined) {
        tasks.push({ id: Number(match[2]), title: match[3].trim(), category });
    }
}
if (tasks.length === 0) {
    throw new Error("Found no tasks. The CSES page layout may have changed.");
}

await writeFile(OUTPUT, `${JSON.stringify(tasks, null, 4)}\n`);
console.log(`Saved ${tasks.length} tasks to ${OUTPUT.pathname}`);
