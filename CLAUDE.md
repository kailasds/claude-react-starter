# CLAUDE.md

This repository is a reusable React frontend starter template, not an application. It provides a component foundation for future projects. The only app UI is a sample dashboard (`src/components/dashboard/`) that demonstrates the default design system. When the user starts their own project, offer to remove it, and keep `src/components/patterns/`, which holds the shared design.md §8 micro-pattern components.

## Stack

- React + Vite + TypeScript
- Tailwind CSS for styling
- shadcn/ui components, already installed as source code (not an npm package)
- Lucide as the icon library

## Conventions

- shadcn/ui components live in `src/components/ui` — reuse them instead of installing another UI component library.
- Shared utilities live in `src/lib`.
- The `@/*` import alias resolves to `src/*` (configured in `tsconfig.json`, `tsconfig.app.json`, and `vite.config.ts`).
- Do not modify or replace the shadcn architecture (`components.json`, the `src/components/ui` structure, the alias setup) unnecessarily.

## Commands

- `npm run dev` — start the local dev server
- `npm run build` — type-check and build for production
- `npm run lint` — lint with oxlint




## UI work (frontend-kit)

This project's UI follows `.claude/skills/frontend-kit`. Read `.claude/skills/frontend-kit/SKILL.md` before building or editing any UI.

- **How it's built** (React + shadcn/ui, file layout, component conventions, the token bridge) is fixed and lives in `.claude/skills/frontend-kit/references/engineering.md`. Before scaffolding anything, check whether a compatible engineering foundation already exists in this project — see engineering.md's detection section. If one exists, don't scaffold, reinstall, or restructure it.
- **What it looks like** (colors, type, radius, spacing, component styling) is specific to this project and lives in `.claude/skills/frontend-kit/references/design.md`, generated from a reference image via `/extract-design`.

## First-run design setup (do this before any development)

The first line of `.claude/skills/frontend-kit/references/design.md` is a setup marker. If it reads `<!-- design-setup: pending -->`, this is a fresh copy of the starter: **before writing any code or building any UI, run the `/setup-design` flow** (`.claude/commands/setup-design.md`), even if the user's first message asks for something else. Tell them in one line that setup comes first. It asks two questions with `AskUserQuestion`:

1. Use the default design system, or provide a screenshot to extract a new one (via `/extract-design`)?
2. The current primary color is blue (`#2A6FE8`). Change it?

The default system is kept pristine in `references/design.default.md`; `design.md` is the active copy. Once setup finishes, the marker reads `complete` and this check no longer applies. The user can run `/setup-design` again any time.