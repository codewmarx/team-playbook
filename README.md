# Team Playbook

## Overview

Team Playbook is a searchable standard operating procedure (SOP) library for distributed teams. In distributed work, procedures are often scattered across documents and chat threads, so team members must ask colleagues for the current process. Team Playbook provides a single place to find a documented process, follow its checklist step by step, and confirm completion.

The application is a local-only prototype built over eight realistic mock SOPs. Product scope and acceptance criteria are defined in `SPEC.md`.

**Live demo:** https://team-playbook-three.vercel.app/

## Features

- A library of eight SOPs across four categories: Onboarding, Engineering, People & Culture, and Customer Support.
- Case-insensitive search across titles, summaries, categories, tags, and step titles, with matching results highlighted on each card.
- Category filtering that combines with search, including an empty state with a reset action.
- An SOP detail view showing category, owner, last-updated date, estimated time, and step count.
- An interactive checklist of native checkboxes with a live completed count, percentage, and progress bar.
- Automatic completion confirmation at 100 percent, with a separate return action and a reset for checked steps.
- Responsive layout from mobile to desktop and full keyboard operability with visible focus indicators.

### User workflow

1. Browse the library, or search and filter to find a process.
2. Open an SOP to review its summary, metadata, and ordered steps.
3. Check off each step; progress updates immediately.
4. At 100 percent, a completion panel confirms the result. Returning to the library preserves the search, filters, progress, and scroll position for the session.

## Technology stack

- React 19 and React DOM
- Vite 8
- JavaScript and JSX
- Tailwind CSS v4 via `@tailwindcss/vite` (design tokens defined in `src/index.css`)
- Oxlint for linting
- npm for package management
- Geist Sans, self-hosted from `public/fonts/`; no external font requests

## Getting started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 8)
- npm

### Installation

```bash
npm install
```

### Development server

```bash
npm run dev
```

The application runs at `http://localhost:5173` by default.

### Production build and preview

```bash
npm run build
npm run preview
```

`npm run build` creates the deployable `dist/` folder. `npm run preview` serves that build locally at `http://localhost:4173` for a final check before deploying.

### Lint

```bash
npm run lint
```

## Project structure

```text
team-playbook/
├── SPEC.md            # Product scope and acceptance criteria
├── PRODUCT.md         # Product context and principles
├── ARCHITECTURE.md    # Stack, structure, data, and state
├── DESIGN.md          # Visual system, tokens, layout, and accessibility
├── AGENTS.md          # Implementation constraints and workflow
├── index.html
├── package.json
├── vite.config.js     # React and Tailwind plugins
├── public/            # Favicon and self-hosted Geist Sans font
└── src/
    ├── main.jsx
    ├── App.jsx        # View state and navigation wiring
    ├── index.css      # Tailwind import, @theme tokens, and Geist Sans @font-face
    ├── components/    # Header, LibraryView, SopCard, SopDetailView, Checklist, ProgressSummary, CompletionPanel
    ├── data/          # Local mock SOP data (sops.js)
    └── utils/         # Search filtering and progress helpers
```

## Implementation notes

- The prototype uses local mock data only (`src/data/sops.js`); there is no backend, authentication, database, API, or persistent storage.
- All state lives in memory. Reloading the page resets the search, filters, selected view, and checklist progress.
- There is no router or URL synchronization; navigation is in-memory view state, and returning from an SOP restores the previous Library scroll position.
- Design tokens are defined once in `src/index.css` and consumed through Tailwind utilities.

## AI tools used

- **v0 (Vercel):** Used to create the initial UI mockup and design.
- **OpenCode:** Used as the AI coding agent for development assistance, documentation, Git setup, and Tailwind CSS configuration.
- **Models used:** DeepSeek V4.1 Flash and Muse Ember 1.1.
- **ChatGPT:** Used as a light assistant for brainstorming ideas.

## Limitations and future improvements

- No persistence, routing, deep links, accounts, or multi-user support; these are outside the prototype's scope.
- No content-management features (creation, editing, publishing) — SOP content is authored directly in `src/data/sops.js`.
- There is no test framework; verification is manual (against the acceptance criteria in `SPEC.md`) plus lint and build.
