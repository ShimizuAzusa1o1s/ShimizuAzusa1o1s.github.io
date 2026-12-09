// Astro build config: site URL, math rendering, and code highlighting themes.
import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { codeThemeDark, codeThemeLight } from "./src/lib/code-themes.mjs";
import { katexPlugin } from "./src/lib/katex-plugin.mjs";

export default defineConfig({
    // The <user>.github.io repository serves the site at the root, so no base path.
    site: "https://shimizuazusa1o1s.github.io",
    markdown: {
        processor: satteri({
            features: { math: true },
            mdastPlugins: [katexPlugin],
        }),
        shikiConfig: {
            themes: { light: codeThemeLight, dark: codeThemeDark },
            // Emit CSS variables only, so the theme toggle can switch the colors.
            defaultColor: false,
        },
    },
});
