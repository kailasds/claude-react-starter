<!-- design-setup: pending -->
<!-- design-source: default (fiscent reference) · primary: blue #2A6FE8 -->
# design.md — Fiscent (default kit design system)

Extracted from the "fiscent" finance-agents dashboard reference (1600×1280). Values sampled from pixels with Pillow unless marked ~approx.
Light, framed app shell: a cool-gray sidebar surface with the main content in one raised, rounded panel. Calm and airy: soft tinted color, almost no shadow, a single saturated blue for action.

> This is the **default** design system shipped with the starter. A pristine copy lives in `design.default.md`; first-run setup (`/setup-design`) either keeps it, recolors its primary, or replaces it via `/extract-design`.

## 1. Corrections to the source

No swatch/token sheet in the reference, so nothing mislabeled. Three measured values are deliberately **adjusted for WCAG AA**, keeping the hue and only darkening it:

| Measured | Used as token | Why |
|---|---|---|
| `#2E79F6` button fill | `--primary: #2A6FE8` | White label on `#2E79F6` is 4.05:1, which fails AA for 15px text. `#2A6FE8` is 4.63:1 and looks the same. `#2E79F6` stays as `--chart-1` for data marks. |
| `#1F915B` delta text | `--success-text: #16804F` | 3.99:1 → 4.96:1 on white |
| `~#75777C` axis/table-header text | `--subtle-foreground: #6E7076` | 4.48:1 → 4.95:1 on white |

## 2. shadcn/ui theme variables

```css
:root {
  /* surfaces */
  --background: #FCFBFC;            /* main content panel */
  --foreground: #131519;
  --card: #FFFFFF;                  /* inset content panel inside a tray card */
  --card-foreground: #131519;
  --popover: #FFFFFF;
  --popover-foreground: #131519;
  --surface-tray: #F4F6FA;          /* the outer "tray" of every card */
  --surface-shell: #F2F4F5;         /* app shell / sidebar surface behind the main panel */

  /* primary family: everything that changes when the primary color changes */
  --primary: #2A6FE8;
  --primary-foreground: #FFFFFF;
  --primary-soft: #ECF3FF;          /* tinted fill: "Working" pill, primary icon tile */
  --primary-soft-foreground: #2468DB;
  --ring: #2A6FE8;

  /* neutrals */
  --secondary: #F1F3F4;             /* segmented-control track, neutral pill */
  --secondary-foreground: #131519;
  --muted: #F1F3F4;
  --muted-foreground: #5E6066;      /* secondary text: subtitles, row descriptions */
  --subtle-foreground: #6E7076;     /* tertiary text: axis ticks, table headers, captions */
  --accent: #EBEDEE;                /* hover + active nav item */
  --accent-foreground: #131519;
  --track: #EFF1F3;                 /* bar tracks, progress track, donut remainder */

  /* status */
  --success: #079B54;
  --success-text: #16804F;
  --success-soft: #DEFAEA;
  --success-soft-foreground: #1B6E47;
  --warning: #E78601;
  --warning-text: #9A5B00;
  --warning-soft: #FFF4CD;
  --warning-soft-foreground: #8A5A12;
  --destructive: #D92D3A;           /* ~approx: no red UI exists in the reference */
  --destructive-foreground: #FFFFFF;

  /* lines */
  --border: #E9EBEE;
  --input: #E4E6EA;                 /* ~approx */

  /* data series / agent categories (fills, not text) */
  --chart-1: #2E79F6;   /* blue: paid out · Payables */
  --chart-2: #A975EC;   /* purple: collected · Receivables (~approx, thin strokes) */
  --chart-3: #E78601;   /* amber: Spend */
  --chart-4: #079B54;   /* green: Treasury */
  --chart-5: #EC4585;   /* pink: Close */

  --radius: 0.6875rem;  /* 11px base. Tiers derive from it, see §6 */

  --sidebar: #F2F4F5;
  --sidebar-foreground: #131519;
  --sidebar-primary: #2A6FE8;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: #EBEDEE;
  --sidebar-accent-foreground: #131519;
  --sidebar-border: #E6E8EB;
  --sidebar-ring: #2A6FE8;
}
/* No .dark block: the reference is light-only (see §9). */
```

New tokens (`--surface-tray`, `--surface-shell`, `--primary-soft*`, `--subtle-foreground`, `--track`, `--success*`, `--warning*`) must be exposed in `@theme inline` as `--color-<name>: var(--<name>)`.

## 3. Color roles

| Color | Its one job |
|---|---|
| **Primary blue** `--primary` | Action and current selection. Used for the primary button (one per region: "New agent", "Approve"), text links ("View all ›", "Manage agents ›", "Edit ›"), the focus ring, and the autonomy progress fill. **No decorative use.** It is the only saturated color in the chrome. |
| Primary soft | Tinted fill behind primary-tinted things: the "Working" status pill and blue icon tiles. |
| Ink `--foreground` | Headings, numerals, primary labels. |
| `--muted-foreground` | Second-line text: subtitles, row descriptions ("Vendors paid on time"). |
| `--subtle-foreground` | Third tier: axis ticks, table column headers, footnotes, section caps ("CONTROLS"). |
| Shell gray `--surface-shell` | The app chrome behind the main panel (sidebar). |
| Tray `--surface-tray` | Outer layer of every card. Content always sits on a white `--card` panel inside it. |
| Green `--success` | Good outcome / positive delta ("+2.1%", "12% vs prior"). Also the Treasury category hue. |
| Amber `--warning` | Something waits on a human: the "Needs you" pill and count, "$183.2k on hold". Also the Spend category hue. |
| Red `--destructive` | Destructive or irreversible actions (Emergency lock, delete). Not shown in the reference. |
| `--chart-1…5` | Each agent/category gets one hue, used consistently for its icon tile, bars, donut slice and solo-rate bar. Only for fills and marks, never body text. |

The logic: **blue = act, amber = waiting on you, green = good, gray = everything else.** Category hues reuse green and amber, so a status meaning always gets a label or icon too, never color alone.

## 4. Hierarchy mechanism

Importance is shown by **size and the white panel**, not by color:
- Big numbers carry each card (`$4.82M`, `142`): 34px, regular weight, on a white inset panel. The gray tray header above them stays quiet.
- The page title is the only text larger than the numerals.
- **One filled blue button per region**; everything else is an outline/white button ("Policies", "Review"). A row that needs a decision gets "Approve" in blue; a row that needs inspection gets a white "Review".
- Amber is the attention signal: if something waits on the human, it is the only warm color in its region (the "Needs you" count, the needs-you pill).

## 5. Typography

- **Family: Figtree** (free, `@fontsource-variable/figtree`). A geometric grotesk with round bowls and a single-storey `g`; closest free match to the reference. Used for everything; no second family.
- **Weights:** 400 for body and display numerals, 500 for titles, labels and nav, 600 for button labels and table primary text.
- **Numerals:** `tabular-nums` on every stat, amount, table number and percentage. Figtree ships `tnum`.
- **Utilities:** the scale is exposed in `@theme inline` as `text-title`, `text-display`, `text-section`, `text-body` and `text-caption` (each with its line-height and tracking). 14px uses `text-sm` and 12px uses `text-xs`. Don't use arbitrary `text-[Npx]`.

| Role | Size / line-height | Weight | Notes |
|---|---|---|---|
| Page title ("Good morning, Maya") | 30 / 36 | 500 | tracking −0.01em |
| Display numeral (stat value) | 34 / 40 | 400 | tracking −0.02em, tabular |
| Section numeral ("$1.94M") | 22 / 28 | 500 | tabular |
| Card / section title | 15 / 20 | 500 | |
| Body / row primary ("Payables") | 15 / 20 | 500 | |
| Secondary text, subtitle | 14 / 20 | 400 | `--muted-foreground` |
| Row description, caption | 13 / 18 | 400 | `--muted-foreground` / `--subtle-foreground` |
| Table header, axis ticks | 13 / 16 | 400 | `--subtle-foreground` |
| Pill / badge text | 13 / 16 | 400 | |
| Section caps ("CONTROLS") | 12 / 16 | 500 | uppercase, tracking 0.08em, `--subtle-foreground` |

## 6. Radius & spacing

**Shell: framed.** The app is a `--surface-shell` field with the sidebar on it, and the main content in **one** raised panel: `--background`, 1px `--border`, `rounded-2xl` (~20px), inset 12px from the viewport's top, right and bottom. This is a deliberate frame, so it is the exception to engineering.md's edge-to-edge default. Nothing else gets an outer frame. (The pale blue-gray border around the screenshot is mockup presentation, not part of the app.)

**Radius tiers.** All tiers derive from `--radius: 11px` and the multipliers already in `index.css`. 11px was chosen so the shadcn primitives in this style (`rounded-lg` on Button/Input/Select, `rounded-xl` on Card) land on the measured tiers with **no primitive edits**.

| Tier | Class | px | Measured | Used by |
|---|---|---|---|---|
| Shell | `rounded-2xl` | 19.8 | ~20 | main content panel |
| Tray | `rounded-xl` | 15.4 | ~16 | card trays (`ui/card`), popovers, tooltip, org switcher |
| Panel / control | `rounded-lg` | 11 | ~11–12 / ~10 | white inset panel inside a tray (15.4 − 4 inset ≈ 11, concentric); buttons, inputs, search, date picker, nav items, segmented track, 36–40px category icon tiles |
| Tile | `rounded-md` | 8.8 | ~8 | 28px header icon tiles, active segment inside the segmented track |
| Pill | `rounded-full` | full | — | status pills, delta pill, count badge, bars, progress bars, dots |

**Spacing scale** (Tailwind units in brackets):

| Step | px | Where |
|---|---|---|
| s1 | 4 (`1`) | tray → inset panel inset; segment-track padding |
| s2 | 8 (`2`) | icon↔label, pill dot↔text, legend gaps, between buttons |
| s3 | 12 (`3`) | shell inset; header icon-tile↔title; table cell gap |
| s4 | 16 (`4`) | tray header padding; list-item vertical padding; sidebar nav item padding-x |
| s5 | 24 (`6`) | inset-panel padding; sidebar padding |
| s6 | 28 (`7`) | gap between cards in a grid and between stacked sections |
| s7 | 36 (`9`) | main panel horizontal padding |

Layout constants: sidebar 264px wide; top bar ~92px with breadcrumb left and search/date/bell right; stat row = 4 equal columns; middle row = chart (~2/3) + "Needs you" (~1/3); bottom row = agents table (~2/3) + autonomy donut (~1/3).
Density: airy. Rows are ~70–80px tall, and big numerals get generous white space.

## 7. Signature components

1. **Tray card.** It always has two layers:
   - The outer tray: `bg-surface-tray border border-border rounded-xl p-1`.
   - The header row, on the tray at `px-4 py-3`: a 28px white icon tile (`bg-card border rounded-md`, 16px neutral icon), then the title (15/500), then a `MoreVertical` kebab (or a text link with `ChevronRight`) on the right.
   - Below the header, a white inset panel (`bg-card rounded-lg p-6`, faint 1px border) holds the content.
   - Never put content straight on the tray.
2. **Stat + bar sparkline.** Inside the inset panel:
   - Left side: the big numeral, with the delta line under it.
   - Right side: about 12 vertical bars, each 4px wide (`rounded-full`), 3px apart, ~48px tall. Each bar sits on a full-height `--track` ghost bar. Bars use the metric's category color.
3. **Two-series area chart** (Recharts via `ui/chart`):
   - Series 1 is a solid `--chart-1` line with a vertical gradient fill from `--chart-1` at ~15% opacity to 0.
   - Series 2 is a `--chart-2` line with no fill.
   - Smooth curves, a dot on the end point, dashed horizontal grid lines in `--border`, and axis ticks in `--subtle-foreground`.
   - Tooltip: a white `rounded-xl` card with a date header. Each row has a 2px colored vertical tick, then the label (muted), then the value (right-aligned, tabular, 500).
   - The header has the legend dots plus a **segmented control** (7D/14D/30D): a `--secondary` track with the active segment as a white `rounded-md` pill.
4. **Autonomy meter:** 4 short segmented dashes (each ~28×4px, `rounded-full`, 4px gap), filled in the agent's category color.
   - Filled count = level: Watch only 1 · Suggests only 2 · Asks first 3 · Acts within policy 4.
   - Unfilled dashes use `--track`.
5. **Donut + legend:**
   - Thick ring (~22px), slices in category colors with small gaps, remainder in `--track`.
   - Center label: percentage 26/500 with "used" underneath (13 muted).
   - Legend rows: square dot, label, then a right-aligned tabular value, divided from the summary rows below by hairlines.

## 8. Recurring micro-patterns

- **Status:** soft **filled pill** (`rounded-full px-2.5 py-0.5 text-[13px]`) with a 6px leading dot and colored text. Not a bare dot next to plain text.
  - Working: `primary-soft` bg + `primary-soft-foreground` text and dot.
  - Needs you: `warning-soft` + `warning-soft-foreground`.
  - Idle / Paused: `secondary` + `muted-foreground`. A time detail is allowed inside the pill ("Idle · 12 PM").
  - Build it once as `StatusBadge` with variants `working | attention | idle | paused`.
- **Delta / trend** has two treatments:
  - **Inline** (stat cards): `ArrowUpRight` 14px + value in `success-text` (500) + context in `muted-foreground`, e.g. "↗ +2.1% vs last week". No pill.
  - **Pill** (section headline next to a big number): `success-soft` bg, `success-soft-foreground` text, `ArrowUpRight`, e.g. "↗ 12% vs prior".
  - A warning variant of the inline form uses `Clock` + `warning-text` ("$183.2k on hold").
  - Build it once as `TrendBadge` with `variant="inline" | "pill"` and `tone="success" | "warning" | "neutral"`.
- **Count badge:**
  - Section header: a small `warning-soft` rounded-md chip with the number, next to "Needs you" when the count means action.
  - Neutral count (nav "3", "Agents 5"): plain `muted-foreground` text, no chip.
- **Icon containers:**
  - Category/row icons: a 36–40px rounded-lg tile, tinted with the category's soft color, holding an 18px icon in the category color.
    - Blue: `primary-soft` / `primary-soft-foreground`.
    - Amber: `warning-soft` / `warning-text`.
    - Green: `success-soft` / `success-text`.
    - Purple and pink have no soft token. Use `chart-2/12` and `chart-5/10` for the tint and the chart color for the icon.
  - Card-header icons: a 28px white rounded-md tile with a 1px border and a neutral icon.
  - Nav icons: no container.
- **Primary/secondary button pair:**
  - Primary: filled `--primary`, 600 label, optional trailing icon (`Plus`).
  - Secondary: white `bg-card border` with a trailing icon (`Shield`).
  - Height 36px (h-9), rounded-lg (the primitive's default).
- **List termination:** lists are short previews ending in a header link ("View all ›", "Manage agents ›"), with an optional footnote row (`ShieldCheck` + caption) closing the card. No pagination or infinite scroll appears in the reference. Full lists live on their own page.
- **Progress / rate bar:** 6px `rounded-full`, category or primary fill on `--track`, value right-aligned and tabular.
- **Icon set:** `lucide-react`, **strokeWidth 1.5 app-wide** (the reference strokes are visibly lighter than lucide's default 2). Sizes are 16px in nav and headers, 18px in row tiles, and 14px inline with text.

| Where | lucide-react icon |
|---|---|
| Collapse sidebar | `PanelLeft` |
| Org switcher | `Building2`, `ChevronsUpDown`/`ChevronDown` |
| Nav: Today · Needs you · Agents · Money · Policies · Proof | `Sun` · `Inbox` · `Users` · `Wallet` · `Shield` · `FileBadge` |
| Nav: Emergency lock · Settings | `Lock` · `Settings` |
| Breadcrumb separator / link chevrons | `ChevronRight` |
| Search · date · notifications | `Search` · `CalendarDays` · `Bell` |
| Policies button · New agent button | `Shield` · `Plus` |
| Stat: Cash on hand · Handled by agents · Waiting on you · Time saved | `Wallet` · `Users` · `Inbox` · `Clock` |
| Card overflow | `MoreVertical` |
| Delta · on-hold | `ArrowUpRight` · `Clock` |
| Money-moved chart header · Autonomy header | `ChartLine` · `ChartPie` |
| Agents: Payables · Receivables · Spend · Treasury · Close | `Receipt` · `BanknoteArrowDown` · `CreditCard` · `Landmark` · `BookOpen` |
| Needs-you rows: reserve move · vendor release · card limit | `Landmark` · `Receipt` · `CreditCard` |
| Proof footnote | `ShieldCheck` |
| Pause all agents | `Pause` |
| Kbd hint | text "⌘K" in a `ui/kbd`, not an icon |

## 9. What the reference doesn't cover

- **Loading, empty, error states:** none shown. Design them fresh:
  - Loading: skeletons shaped like the tray card.
  - Empty "Needs you": a positive message ("Nothing needs you right now") with `Inbox`.
  - Errors: shown inline in the inset panel with a retry `Button variant="outline"`.
- **Destructive red:** not present. `--destructive #D92D3A` is ~approx, chosen to sit beside the palette at AA (4.79:1 with white).
- **Dark mode:** not shown. No `.dark` tokens are defined; it would need its own extraction or deliberate design.
- **Hover/pressed for the primary button:** not shown. Suggested hover is `--primary` at 90% (`hover:bg-primary/90`), applied instantly per polish.md §7.
- **Scale:** the table shows 5 agents and "Needs you" shows 3 items. Behavior at 50+ needs a dedicated list page; keep the dashboard cards as capped previews.
- **Accessibility gaps in the reference:**
  - The amber `#E78601` fill is 2.69:1 on white. Fine for bars that have labels, never for text.
  - Category colors double as status (green/amber), so always pair them with a label.
  - Thin 1.5 strokes at 14px are light; keep icons decorative (`aria-hidden`) next to text.
- **Responsive behavior:** desktop only.
  - Below ~1024px: collapse the sidebar into a sheet and stack the 2/3 + 1/3 rows.
  - Below ~640px: the stat row becomes 2×2, then 1 column.
- **Avatars:** a photo avatar appears. Apply polish.md §4's inset outline.
