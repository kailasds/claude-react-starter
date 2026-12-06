# React Starter for Claude Code

This is a ready-made starting point for building a website or web app with Claude Code.

Everything is already set up for you. You unzip it, install it, answer two quick questions about how you want your app to look, and then just tell Claude what to build.

**What you get:**

- A project that's ready to run, with all the building blocks (buttons, forms, tables, charts, menus and more) already included.
- A clean, professional design you can use straight away, or replace with one copied from any screenshot you like.
- Built-in design rules that Claude follows on every page, so your app looks consistent and thoughtfully designed instead of "AI-generated".
- A sample dashboard so you can see the design in action right away.

---

## What you need first

1. **Node.js** (version 20 or newer). This is what runs the project on your computer. Download it from [nodejs.org](https://nodejs.org/). To check if you already have it, open a terminal and type `node -v`.
2. **Claude Code**, either the desktop app or the terminal version. See the [install guide](https://docs.claude.com/en/docs/claude-code/overview).

---

## Getting started

### Step 1: Unzip the file

Double-click `claude-react-starter.zip` (or right-click it and choose "Extract"). You'll get a folder called **claude-react-starter**. You can rename it to whatever your project is called.

### Step 2: Install

Open a terminal inside that folder and type:

```bash
npm install
```

This downloads everything the project needs. It takes a minute or two. You may see some warnings scroll by; that's normal. Only worry if it says **error** at the end.

> **How do I open a terminal inside the folder?**
> **Mac:** right-click the folder in Finder and choose *New Terminal at Folder*.
> **Windows:** open the folder, click the address bar, type `cmd` and press Enter.

### Step 3: Open the project in Claude Code

- **Using the desktop app:** open the project folder in the Code tab.
- **Using the terminal:** type `claude` in the same terminal and press Enter.

Then say hello, for example: *"Let's set up this project."*

### Step 4: Answer two questions

Before Claude builds anything, it asks you two questions to decide how your app will look. Just pick an answer for each.

#### Question 1: "Use the default design, or provide a screenshot?"

- **Use the default** (recommended if you're not sure). You get a light, modern look with a blue accent color, a clean font and soft rounded cards. It's ready to go.
- **Provide a screenshot.** Have a website or app whose look you love? Take a screenshot and drop it into the chat (drag it in, or copy and paste). Claude studies it and copies its style for your project: the colors, the font, how rounded the corners are, the spacing, and the look of buttons and labels.

**Tips for a good screenshot:**
- Use one full screen of a real app or website, not a collage of several.
- Bigger and sharper is better; the colors come out more accurate.
- Afterwards, Claude tells you what it picked up and fills in anything the screenshot didn't show, like what an error message should look like.

#### Question 2: "Do you want to change the main color?"

The main color is the one used for important buttons, links and highlights. Claude tells you what it is right now (blue, if you chose the default) and gives you a few choices:

- **Keep it as it is.**
- **Pick one of the suggested colors.**
- **Choose your own.** Type any color, like "forest green", "purple" or a color code such as `#7C3AED`.

Don't worry about picking a color that's hard to read. If text on your color would be hard to see, Claude makes the shade slightly darker and tells you. If your color is already used for something else (for example, green usually means "success"), Claude points that out and asks what you'd like to do.

That's it! Once you've answered both, setup is done and Claude won't ask again.

### Step 5: See your app

In the terminal, type:

```bash
npm run dev
```

Then open **http://localhost:5173** in your web browser. You'll see the sample dashboard in the design you chose.

Now you're ready to build. Just tell Claude what you want, in plain words.

---

## Things you can ask Claude

You don't need to know any code. Just describe what you want, for example:

- *"Build a login page."*
- *"Add a settings page with sections for profile, password and notifications."*
- *"Make a table of customers with search and filters."*
- *"Remove the sample dashboard, I'm ready to start my own app."*

Claude automatically follows the design you chose, so every new page matches the rest.

### Changing your mind later

| If you want to… | Do this |
|---|---|
| Try a different look | Type `/setup-design` in Claude and answer the questions again. |
| Copy the style of a new screenshot | Type `/extract-design` and paste the screenshot. |
| Go back to the original default design | Type `/setup-design` and choose **Use the default**. The original is always kept safe. |
| Only change the main color | Type `/setup-design`, keep your design, and pick a new color. |

---

## Useful commands

Type these in the terminal (inside the project folder):

| Command | What it does |
|---|---|
| `npm run dev` | Starts your app so you can see it in the browser at http://localhost:5173 |
| `npm run build` | Gets your app ready to publish online |
| `npm run preview` | Lets you preview the publish-ready version |
| `npm run lint` | Checks the code for common mistakes |

Type these in Claude:

| Command | What it does |
|---|---|
| `/setup-design` | Asks the two design questions again |
| `/extract-design` | Creates a new design from a screenshot you paste |

---

## Why your app won't look "AI-generated"

AI tools often produce apps that all look the same: the same default font, purple-to-blue gradients, rows of identical boxes, vague text like "Build the future". This starter includes a set of rules that Claude reads before it designs anything. In short, Claude will:

- **Stick to your design.** It uses your chosen colors, font and style everywhere, and doesn't invent new ones.
- **Give every color a purpose.** For example, blue means "click here", amber means "this needs your attention", green means "all good".
- **Avoid the usual AI clichés.** No generic gradients, no copy-paste card rows, no meaningless animations.
- **Think about the less exciting moments too.** Every page gets a proper look for when it's loading, when there's no data yet, and when something goes wrong.
- **Keep it easy to use for everyone.** Text stays readable, everything works with a keyboard, and nothing relies on color alone.
- **Check its own work** against a checklist before calling a page finished.

---

## Something not working?

| Problem | What to try |
|---|---|
| Claude didn't ask the two design questions | Type `/setup-design` to start them yourself. |
| `npm install` shows an error | Check you have Node.js 20 or newer (`node -v`). Delete the `node_modules` folder if one appeared, then run `npm install` again. |
| The browser page doesn't open | Make sure `npm run dev` is still running in the terminal. If it shows a different address than http://localhost:5173, use that one. |
| Colors from my screenshot look a bit off | Ask Claude to run the screenshot again. Claude is most accurate when it can measure the image directly, and it will tell you if any colors were estimated. |
| A page doesn't match the design | Tell Claude which part looks wrong. It'll find and fix it. |

---

## For developers

<details>
<summary>Technical details (click to expand)</summary>

**Stack:** React 19, Vite, TypeScript, Tailwind CSS v4, all [shadcn/ui](https://ui.shadcn.com/) components (as source in `src/components/ui`), [Lucide](https://lucide.dev/) icons, Figtree font.

**How the design system works:**
- `.claude/skills/frontend-kit/references/design.md` is the active design system. `design.default.md` is the untouched default.
- The design's values are CSS variables in `src/index.css`. Components only use those variables, so changing the design restyles the whole app without editing components.
- Tailwind v4: there's no `tailwind.config.ts`. The theme mapping is the `@theme inline` block in `src/index.css`.
- `engineering.md` (how UI is built), `anti-slop.md` (what to avoid, plus the done checklist) and `polish.md` (finishing details) are the fixed rules. `extracting.md` is the screenshot method.
- `.claude/skills/frontend-kit/scripts/primary-color.mjs` derives the primary color shades with WCAG AA contrast.

**Project layout:**

```
├── CLAUDE.md                     # rules Claude reads every session
├── .claude/commands/             # /setup-design and /extract-design
├── .claude/skills/frontend-kit/  # the design skill, rules and design system
└── src/
    ├── index.css                 # design variables (colors, corners, fonts, text sizes)
    ├── App.tsx                   # app root
    ├── components/ui/            # shadcn/ui components
    ├── components/patterns/      # shared design pieces (cards, status and trend badges, meters)
    └── components/dashboard/     # the sample dashboard (safe to delete)
```

**Sample dashboard states:** add `?state=loading`, `?state=empty` or `?state=error` to the dev URL.

**Removing the sample:** delete `src/components/dashboard/` and replace `src/App.tsx` with your own root. Keep `src/components/patterns/` and the `LucideProvider strokeWidth={1.5}` wrapper.

**Import alias:** `@/*` resolves to `src/*`.

**Adding a newer shadcn component:**

```bash
npx shadcn@latest add <component>
```

</details>
