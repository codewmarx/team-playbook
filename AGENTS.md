# AGENTS.md — Team Playbook

## Context and authority

Team Playbook is a small, client-only React prototype: a searchable library of eight SOPs with detail views, checklists, progress, completion, and reset.

- `SPEC.md` owns product scope, behavior, content counts, and acceptance criteria.
- `ARCHITECTURE.md` owns stack, Tailwind setup, structure, components, data, state, and flow.
- `DESIGN.md` owns visual tokens, layout, responsive behavior, accessibility, and copy.
- This file owns commands, constraints, conventions, editing safety, and verification.

If documents conflict, stop and ask. Do not silently choose one.

## Commands

Run from the project root:

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

There is no test framework. Do not add one.

## Constraints

- React 19 function components, JavaScript/JSX, Vite 8, and Tailwind CSS v4.
- Local mock data only; no backend, authentication, database, API, fetch, or network content.
- No storage, router, URL synchronization, deep links, or browser-history handling.
- No state library, Context, reducer, or custom store.
- No component library, shadcn/ui, Radix wrapper, icon library, animation library, or date library.
- No external font requests, images, analytics, or third-party scripts. Geist Sans is self-hosted from `public/fonts/` and declared with `@font-face` in `src/index.css`; do not add Google Fonts, CDN font links, Next.js font helpers, or font packages.
- The only approved dependencies are `tailwindcss` and `@tailwindcss/vite`; setup is in `ARCHITECTURE.md § Tailwind CSS v4 setup`. Do not add `tailwind.config.js`, PostCSS, or Autoprefixer.
- Do not add features outside `SPEC.md`.

## Conventions

- PascalCase component files; camelCase utility files; lowercase data files.
- `App` is the only default export; other components use named exports.
- Keep child components presentational and callback-driven. `App` owns `selectedSopId`, `query`, `category`, and `completedBySop`.
- Derive filtered lists, counts, percentages, and completion during render. Update objects and arrays immutably.
- Use stable IDs for keys. Do not add `useMemo`, `useCallback`, or virtualization for eight SOPs.
- Use semantic HTML and the accessibility rules in `DESIGN.md § Accessibility`. No div-based buttons or fake checkboxes.
- Use token utilities from `DESIGN.md § Design tokens`; keep raw hex values only in `@theme`.
- Do not use arbitrary Tailwind values when a token or standard spacing step exists, and do not build class names dynamically.
- Do not create wrapper components, a barrel file, or a design-system layer. A local class-string constant is acceptable when a long recipe repeats; do not add a shared styling abstraction preemptively.
- Custom CSS is limited to the base body treatment, reduced-motion override, or a small justified rule. The only inline-style exception is dynamic progress width.

## Safe editing

- Read the relevant documents and target file before editing. Make targeted changes; do not rewrite unrelated code.
- Do not edit `node_modules/` or hand-edit `package-lock.json`; let `npm install` update it.
- Preserve the Vite React plugin, devtools settings, Oxlint config, and `#root` entry.
- Do not delete scaffold assets in `src/assets/` or `public/`.
- Do not edit these documents to make a shortcut pass; if a document is wrong, stop and ask.
- Do not add README content unless explicitly requested.
- Expected changes: Tailwind packages, the Vite plugin, `src/index.css`, `src/App.jsx`, new data/utils/components, deleting `src/App.css` after removing its import, and updating `index.html` title/meta only.
- Never run destructive cleanup commands.

## Workflow

1. Apply the Tailwind v4 setup from `ARCHITECTURE.md`.
2. Create the mock data and `searchSops.js` / `progress.js`.
3. Build components in this order: `Header`, `SopCard`, `Checklist`, `ProgressSummary`, `CompletionPanel`, `LibraryView`, `SopDetailView`.
4. Wire state, derived data, and handlers in `App.jsx`.
5. Remove the scaffold UI, update the page title, then run verification.

## Verification

- `npm run lint` and `npm run build` exit successfully; `npm run dev` starts without Tailwind/PostCSS errors.
- `src/index.css` uses `@import "tailwindcss";` and the `@theme` tokens; the Vite plugin is configured; no Tailwind config or v3 directives exist.
- Walk through `SPEC.md § Acceptance criteria` (AC-01 to AC-12).
- Check 375px, 768px, and 1280px layouts, 200% zoom, keyboard-only flow, visible focus, and heading focus after view changes.
- Confirm reduced motion, no white text on orange, no small orange text on white, and no horizontal scrolling.
- Confirm Geist Sans is the computed body and control font, and that the page makes no external font requests.
- Confirm no raw hex outside `@theme`, no unnecessary arbitrary values, no extra dependencies, and no content network requests.
- Confirm the data has exactly 8 SOPs and 2 per category.

## Done

A task is complete when all applicable acceptance criteria pass, lint and build succeed, no scope or dependencies were added, only intended files changed, and the handoff lists the checks actually run.
