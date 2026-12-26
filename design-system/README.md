# Azusa Minimal

A quiet, cool-neutral system for sites, slides, documents, and app UI. Content leads. The interface stays out of the way.

## Principles

1. **Content first.** Every element must help the reader. Remove an element if the page works without it.
2. **One accent.** Use `accent` for the single most important action or data series in a view. Everything else stays in slate neutrals.
3. **Borders, not shadows.** Separate areas with a 1px `border` hairline. Use `shadow-overlay` only for elements that float, such as menus and dialogs.
4. **Space as structure.** Group related items with small gaps and separate groups with large gaps. Use the spacing scale and no values outside it.
5. **Both themes, same file.** Build every view with color tokens only, so light and dark work without changes.

## Color

The palette is slate. Text and fills come from a short list of tokens.

| Role | Token | Use |
| --- | --- | --- |
| Page | `bg` | Background behind all content. |
| Raised area | `surface` | Cards, panels, inputs, slide content areas. |
| Quiet fill | `surface-muted` | Hover rows, code blocks, table headers. |
| Hairline | `border` | Dividers, card outlines, table rows. |
| Control edge | `border-strong` | Input and checkbox borders. Meets 3:1. |
| Text | `ink`, `ink-muted` | Primary text, then secondary text and icons. |
| Emphasis | `accent`, `accent-hover`, `accent-ink` | Primary button, active state, key series. |
| Focus | `focus` | 2px focus ring only. |
| Status | `danger`, `success` | Errors and confirmations. Always add an icon or a word. |

Rules:

- Put body text in `ink`. Use `ink-muted` for captions, metadata, and labels.
- Use at most one `accent` fill per view region. A second primary action becomes a secondary button.
- In charts, draw the key series in `accent` and other series in `ink-muted` and `border-strong`. Tell series apart by lightness and labels, not by hue alone.
- The slate tones are close in lightness. When a diagram uses three or more tones, label every region in text. The color only supports the label.
- `focus` is the only blue in the system. Do not use it for links or decoration.

## Typography

The font tells the reader what kind of symbol it is. Each kind has one font, and the kinds never share a font.

| Role | Font | Examples |
| --- | --- | --- |
| Text | **Space Grotesk**, weights 400, 500, 600, 700 | Prose, headings, buttons |
| Math | LaTeX, typeset by KaTeX or MathJax | $O(n + m)$, $\pi[i]$, $g(x)$ |
| Code and system labels | **JetBrains Mono**, weights 400 and 600 | `pi[k - 1]`, `kmp_search`, dates, tags |

Load Space Grotesk and JetBrains Mono from Google Fonts. The `sans` and `mono` families in the tokens name the fallbacks.

- Set every identifier, expression, value, and string that comes from code in the code font. This applies in prose, tables, labels, and diagrams.
- Set every variable and formula from mathematics in LaTeX, as the Math notation section says.
- Do not set a code symbol in Space Grotesk, or a math symbol in the code font. When one idea exists in both forms, use the form the reader sees nearby. For example, write `pi[i]` next to Python code and $\pi[i]$ next to a definition.

| Style | Size / line | Weight | Use |
| --- | --- | --- | --- |
| `display` | 60 to 112 / 0.9 | 700 | Name in the hero |
| `h1` | 36 to 60 / 1.05 | 700 | Page title, home section title |
| `h2` | 36 / 40 | 700 | Section heading on a subpage |
| `h3` | 24 / 30 | 700 | Card and row title |
| `prose-h2` | 26 / 32 | 700 | Section heading in a note |
| `prose-h3` | 19 / 26 | 700 | Subsection heading in a note |
| `lead` | 18 / 30 | 400 | Introduction text |
| `body` | 16 / 26 | 400 | Default text |
| `small` | 14 / 20 | 400 | Captions, buttons, navigation |
| `table` | 13 / 20 | 400 | Table cells in a note |
| `label` | 12 / 16 | 400 | Dates, tags, system labels, in the code font |

`display` and `h1` grow with the window width between the two sizes.

Rules:

- Use size and weight to build hierarchy, not color. Headings are 700 and text is 400.
- Set headings with tight letter spacing, from -0.03em to -0.05em.
- Set section titles, buttons, and navigation links in uppercase. Keep the case of note titles, project titles, and position titles, because their case carries meaning.
- Skill group titles and timeline titles may use 20 to 22px, because they sit in dense lists.
- Keep reading lines between 60 and 75 characters, about 640px at `body`.
- Do not use italics or underlines for emphasis in UI. Use 500 weight. Underline links only.

### Terminal style

The site uses a few terminal cues. They give it a voice, so keep them short and few.

- Join the words of a label with an underscore, such as `TECH_STACK` or `CSES_ALL`. Use this for section titles on the home page and for system labels only.
- Separate two pieces of metadata with `//`, such as `2026-12 – Present // Taipei, Taiwan`.
- Show real data in system panels. Do not invent numbers, such as a CPU load.
- Animate only the hero cursor and the status dot. Stop both when the reader prefers reduced motion.

### Slides

Slides use their own scale on a 1920×1080 canvas.

| Style | Size / line | Weight | Use |
| --- | --- | --- | --- |
| `slide-display` | 112 / 112 | 600 | Cover title, once per deck |
| `slide-title` | 56 / 62 | 600 | Slide heading at the top margin |
| `slide-subtitle` | 36 / 43 | 600 | Card and block titles |
| `slide-body` | 28 / 42 | 400 | Body text and table cells |
| `slide-small` | 24 / 35 | 400 | Captions, eyebrows, footers |

- Do not use any size below `slide-small` on a slide.
- Use 128px margins on all sides. Put the footer row 64px above the bottom edge.
- Use the `bg` background for content slides. Use the dark `ink` background for the cover and the summary only.

### Code

- Set code blocks as a code cell: a `surface` fill with a 1px `border` edge and `radius-md` corners.
- Give the cell a header row on a `surface-muted` fill with a `border` line below it. Put the language in the code font at `label` size and `ink-muted` on the left, and a ghost "Copy" button on the right.
- Show line numbers in `ink-muted`, in a column that copying skips.
- Highlight code with the GitHub Light and GitHub Dark syntax themes, so each site theme gets its matching code colors. This is the one exception to the slate palette, because syntax color helps the reader scan code. On slides, still highlight with weight and lightness only: keywords use weight 600, comments use `ink-muted`, and key lines get a `surface-muted` band.
- On slides, a text phrase cannot change font inside a line. So put each code symbol in its own block, such as a line under the sentence or a table cell, and reword the sentence around it.
- If a whole table holds code values, set the whole table in the code font. Write results as code, such as `True` and `False`, not "yes" and "no".

## Math notation

Write all math notation in LaTeX. Do not build formulas from Unicode symbols such as ² or ×.

- **Docs and sites.** Typeset LaTeX with KaTeX or MathJax. Inline math is allowed.
- **Slides.** Slides cannot run scripts. So render each formula to an SVG with MathJax before you place it. Color the glyphs `ink` on light slides.
- Put each slide formula on its own line, because a slide cannot place an image inside a line of text. Reword the sentence around it.
- Give each formula SVG an `aria-label` that reads the formula as words, such as "n equals 4 V plus 17".
- Keep the LaTeX source, so the formula can be rendered again when it changes.

## Spacing and layout

The scale is a 4px grid: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-6` 24, `space-8` 32, `space-12` 48, `space-16` 64, `space-24` 96.

- Pad cards with `space-6`. Separate cards with `space-6`.
- Limit the page width to 1280px. Use `space-4` as the page margin, and `space-8` from 1024px up. Slides use 128px margins instead, as the Slides rules say.
- On the home page, let each section span the window. Give it `space-24` of vertical padding and a `border` line on top.
- On a subpage, separate sections with `space-16`.
- From 860px up, use a split layout with a 4:8 column ratio. Put the title or the metadata on the left and the content on the right.
- Align content to a single left edge. Center only the contact section, "view all" buttons, and empty states.

## Shape

- Square corners for cards, panels, avatars, and timeline markers.
- `radius-md` (6px) for buttons, inputs, and code cells.
- `radius-sm` (4px) for tags, checkboxes, and small inline controls.
- `radius-full` for status badges and status dots only.

## Components (guidance)

The website implements these components in `src/components/`. Build other controls from tokens as follows.

- **Section title.** Uppercase `h1` style, then a 96 × 4px `accent` bar, then an optional `ink-muted` lead.
- **Page quote.** `body` text in `ink-muted` under a page title, then the author as a `label` after `//`. Check the wording and the author against a source first.
- **Hero.** Status badge, `display` name with a cursor in `border-strong`, `lead` text, and one primary button. Slate lines in `border` cross the background.
- **System panel.** `surface` fill with a `border` outline and an `accent` bracket in each corner. It holds `label` text and 4px progress bars.
- **Project cover.** A line drawing on `surface-muted`, with `border-strong` lines and a few `accent` fills. It shows what the project does.
- **Row.** `h3` title on the left, `label` metadata on the right, an excerpt below, and a `border` line under the row.
- **Primary button.** `accent` fill, `accent-ink` text, `radius-md`, padding 10px × `space-6`, uppercase `small` text at 500. Hover uses `accent-hover`.
- **Secondary button.** `surface` fill, 1px `border-strong` edge, `ink` text.
- **Ghost button.** No fill or edge. `ink-muted` text that turns `ink` on hover, with a `surface-muted` fill.
- **Input.** `surface` fill, 1px `border-strong` edge, `radius-md`, `ink` text, `ink-muted` placeholder. An invalid input uses a `danger` edge and a `danger` message below it.
- **Card.** `surface` fill, 1px `border` edge, square corners, `space-6` padding. Hover uses a `border-strong` edge. No shadow.
- **Table.** `small` or `body` text, `surface-muted` header row, `border` lines between rows only.
- **Focus.** A 2px `focus` outline with a 2px offset on every interactive element.

## Iconography

- Use outline icons with a 1.5px stroke on a 24px grid, such as Lucide.
- Draw icons in `ink-muted`. Use `ink` when the icon is the only label, and `accent-ink` on accent fills.
- Size icons at 16px next to `small` or `label` text and at 20px next to `body` text. Use 32px in a field-of-study tile.
- Do not use emoji or filled illustration icons in UI.

## Voice

- Write short, direct sentences in the active voice.
- Write button labels as verbs, such as "Save", "Run", or "Export".
- Do not use exclamation marks in UI text.

## What to avoid

- Gradients, glows, and colored backgrounds behind sections.
- More than one accent color, or accent used for decoration.
- Shadows on cards and buttons.
- Left-border colored cards and emoji cards.
