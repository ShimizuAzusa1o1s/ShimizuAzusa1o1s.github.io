// Shiki themes that follow the Azusa Minimal rule for code: weight and lightness only.

/**
 * Build a monochrome Shiki theme from the slate tokens of one color theme.
 *
 * @param {"light" | "dark"} type - The color theme.
 * @param {{ ink: string, muted: string, surface: string }} colors - Token values.
 * @returns {import("shiki").ThemeRegistrationRaw} The Shiki theme.
 */
function makeTheme(type, colors) {
    return {
        name: `azusa-minimal-${type}`,
        type,
        colors: {
            "editor.background": colors.surface,
            "editor.foreground": colors.ink,
        },
        settings: [
            { settings: { foreground: colors.ink, background: colors.surface } },
            {
                scope: ["comment", "punctuation.definition.comment"],
                settings: { foreground: colors.muted },
            },
            {
                scope: ["keyword", "storage", "storage.type", "storage.modifier"],
                settings: { fontStyle: "bold" },
            },
        ],
    };
}

export const codeThemeLight = makeTheme("light", {
    ink: "#0f172a",
    muted: "#475569",
    surface: "#ffffff",
});

export const codeThemeDark = makeTheme("dark", {
    ink: "#f1f5f9",
    muted: "#94a3b8",
    surface: "#1e293b",
});
