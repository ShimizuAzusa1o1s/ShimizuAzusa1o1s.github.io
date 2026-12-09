// Sätteri mdast plugin that renders math nodes to KaTeX HTML at build time.
import katex from "katex";

/**
 * Render one LaTeX source string as raw HTML for the Markdown tree.
 *
 * @param {string} source - The LaTeX source without the dollar delimiters.
 * @param {boolean} displayMode - Whether to render the formula as a block.
 * @returns {{ raw: string, mdxExpressions: false }} The raw HTML content.
 */
function renderMath(source, displayMode) {
    // An error in one formula shows as red source text, so the build does not stop.
    const html = katex.renderToString(source, { displayMode, throwOnError: false });
    // KaTeX HTML holds braces, so the parser must not read them as MDX expressions.
    return { raw: html, mdxExpressions: false };
}

/**
 * Create the KaTeX plugin for one document.
 *
 * The parser reads `$$ ... $$` inside a paragraph as inline math. Notes copied from
 * CSES use that form for display formulas, so a `$$` delimiter selects display mode
 * in both places. The factory receives the source, which holds the delimiters.
 *
 * @param {import("satteri").PluginFactoryContext} context - The compile context.
 * @returns {import("satteri").MdastPluginDefinition} The plugin.
 */
export function katexPlugin({ source }) {
    return {
        name: "katex",
        // Positions give the source offset of each node, so the delimiter is readable.
        options: { position: true },
        math: (node) => renderMath(node.value, true),
        inlineMath: (node) => {
            const start = node.position?.start.offset;
            const isDisplay = start !== undefined && source.startsWith("$$", start);
            return renderMath(node.value, isDisplay);
        },
    };
}
