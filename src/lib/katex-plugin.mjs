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

/** @type {import("satteri").MdastPluginDefinition} */
export const katexPlugin = {
    name: "katex",
    math: (node) => renderMath(node.value, true),
    inlineMath: (node) => renderMath(node.value, false),
};
