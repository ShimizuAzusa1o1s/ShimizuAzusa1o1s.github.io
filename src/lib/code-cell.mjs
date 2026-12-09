// Shiki transformer that wraps each code block in a cell with a language label and a
// copy button. The copy script lives in src/layouts/ProseLayout.astro.

/** Lucide "copy" icon, drawn with the shared .icon class. */
const COPY_ICON = {
    type: "element",
    tagName: "svg",
    properties: { class: "icon", viewBox: "0 0 24 24", ariaHidden: "true" },
    children: [
        {
            type: "element",
            tagName: "rect",
            properties: { width: "14", height: "14", x: "8", y: "8", rx: "2" },
            children: [],
        },
        {
            type: "element",
            tagName: "path",
            properties: {
                d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
            },
            children: [],
        },
    ],
};

/** @type {import("shiki").ShikiTransformer} */
export const codeCellTransformer = {
    name: "code-cell",
    root(root) {
        const pre = root.children[0];
        if (!pre) return;
        // A fence without a language reaches Shiki as "plaintext". "text" reads better.
        const raw = this.options.lang;
        const lang = !raw || raw === "plaintext" ? "text" : raw;
        const header = {
            type: "element",
            tagName: "div",
            properties: { class: "code-cell-header" },
            children: [
                {
                    type: "element",
                    tagName: "span",
                    properties: { class: "code-cell-lang" },
                    children: [{ type: "text", value: lang }],
                },
                {
                    type: "element",
                    tagName: "button",
                    properties: {
                        type: "button",
                        class: "code-cell-copy",
                        ariaLabel: "Copy code",
                    },
                    children: [
                        COPY_ICON,
                        {
                            type: "element",
                            tagName: "span",
                            properties: { class: "code-cell-copy-label" },
                            children: [{ type: "text", value: "Copy" }],
                        },
                    ],
                },
            ],
        };
        root.children = [
            {
                type: "element",
                tagName: "figure",
                properties: { class: "code-cell" },
                children: [header, pre],
            },
        ];
    },
};
