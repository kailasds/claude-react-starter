---
description: First-run design setup — keep the default design system or extract one from a screenshot, then optionally change the primary color
---

You are running this starter's first-run design setup. It decides which design system the project builds against **before any UI is developed**. Ask the questions with the `AskUserQuestion` tool, one decision at a time, and don't build anything until the setup is complete.

Files involved:
- `.claude/skills/frontend-kit/references/design.md`: the active design system. Its first line is the setup marker: `<!-- design-setup: pending -->` or `<!-- design-setup: complete -->`.
- `.claude/skills/frontend-kit/references/design.default.md`: the pristine default system (the "Fiscent" blue dashboard). **Never edit this file**; it is what "default" restores.
- `src/index.css`: the `:root` block mirrors design.md §2.
- `.claude/skills/frontend-kit/scripts/primary-color.mjs`: derives the primary token family from one color.

## Question 1: which design system?

Ask:

> **Design system.** This starter ships with a default design system: a light, framed dashboard style with a blue primary color, Figtree type and soft tinted status pills. Do you want to use it, or provide a screenshot of a design you'd like to follow instead?

Options:
1. "Use the default (Recommended)": the built-in system.
2. "Provide a screenshot": extract a new system from your reference image.

- **Default:** if design.md's second line doesn't say `design-source: default`, restore it by copying `design.default.md` over `design.md` and rewriting `src/index.css`'s `:root` block from its §2. Otherwise leave it as is.
- **Screenshot:** ask the user to paste the reference image (if they haven't already), then follow `.claude/commands/extract-design.md` in full. That overwrites design.md and wires `src/index.css`. Then continue to Question 2 using the primary color that extraction produced.

## Question 2: change the primary color?

Read the current primary from design.md's second line (`primary: <name> <hex>`), then ask:

> **Primary color.** The current primary color is <name> (<hex>). It's used for primary buttons, links, the focus ring, the active-state tint and the first chart series. Do you want to change it?

Options:
1. "Keep <name> (Recommended)"
2. Up to two suggestions whose hue does **not** collide with a status or category color already in design.md §3. For the default system that rules out green, amber/yellow, red, purple and pink, so suggest e.g. "Indigo #4F46E5" and "Teal #0F766E".
3. "Graphite #1F2937": a monochrome brand option.

The user can also pick "Other" and type any color name or hex. Convert a color name to a hex and say which hex you used.

If they keep the current color, skip to **Finish**.

### Applying a new primary color

1. Run `node .claude/skills/frontend-kit/scripts/primary-color.mjs "<hex>"`. It returns the token values for `--primary`, `--primary-foreground`, `--primary-soft`, `--primary-soft-foreground`, `--ring`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-ring` and `--chart-1`, with AA contrast already enforced, plus warnings.
2. **Handle warnings before writing anything:**
   - *Hue collision* (e.g. the user picks green, which already means "success"): tell the user plainly and ask whether to recolor the colliding role. Recommend giving it the old primary hue (e.g. Treasury/`--chart-4` becomes the old blue `#2E79F6`). Never leave one hue meaning two things. If the collision is with `--success` or `--warning` themselves, recommend keeping the status color and choosing a different primary instead.
   - *Darkened for contrast* or *dark ink on a light primary*: tell the user in one line what was adjusted and why.
3. Update `design.md`:
   - The second-line marker (`primary: <name> <hex>`).
   - The values in §2.
   - The "Primary blue" row in §3, renamed for the new color; its job stays the same.
   - Any §1 correction row that mentions the old primary.
   - `design-source` becomes `default (primary recolored)` when it started from the default.
4. Copy the same values into the `:root` block of `src/index.css`. Change nothing else in the CSS and no component files; components route through the tokens.
5. Verify:
   - Run `npm run build`.
   - If the dev server is available, check a primary `Button`, a link and a focus ring in the preview.

## Finish

1. Change design.md's first line to `<!-- design-setup: complete -->`.
2. Summarize in 2–3 lines: which system is active, the primary color (with any contrast adjustment), and that `/setup-design` can be run again any time to switch back to the default or recolor.

## Re-running later

If the marker already says `complete`, still run both questions; the user is deliberately changing the setup. "Use the default" then means restoring `design.default.md` over the current system, so confirm before overwriting an extracted design.

$ARGUMENTS
