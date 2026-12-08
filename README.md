# Team Playbook

## Overview

Team Playbook is a searchable standard operating procedure (SOP) library for distributed teams. The goal is to give team members one place to find a documented process, follow its checklist, and confirm completion without asking for the latest version.

This repository currently contains the project documentation, the Vite + React scaffold, and the Tailwind CSS v4 design-token setup. The application UI is not yet implemented.

## Status

- Project documentation, tooling, and Tailwind configuration are in place.
- Application views and components have not been built yet.

## Features

The product scope is defined in `SPEC.md`. These MVP capabilities are planned and not yet implemented:

- A library of eight SOPs across four categories.
- Case-insensitive search across titles, summaries, categories, tags, and step titles.
- Category filtering, combined with search, including an empty state.
- An SOP detail view with metadata and an ordered checklist.
- An interactive checklist with live completed count, percentage, and progress bar.
- An inline completion confirmation at 100 percent, with a reset action.
- Responsive layout and keyboard-accessible controls.

Currently implemented:

- Vite + React development and build setup.
- Tailwind CSS v4 with the project design tokens in `src/index.css`.
- Lint and build scripts.

## Technology stack

- React 19
- Vite 8
- JavaScript and JSX
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Oxlint
- npm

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

The app runs at `http://localhost:5173` by default.

### Production build

```bash
npm run build
npm run preview
```

Lint the code with:

```bash
npm run lint
```

## Project structure

```text
team-playbook/
├── SPEC.md            # Product scope and acceptance criteria
├── ARCHITECTURE.md    # Stack, structure, data, and state
├── DESIGN.md          # Visual system, tokens, layout, accessibility
├── AGENTS.md          # Implementation constraints and workflow
├── index.html
├── package.json
├── vite.config.js     # React and Tailwind plugins
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx        # Currently the Vite starter
    ├── App.css
    ├── index.css      # Tailwind import and @theme tokens
    └── assets/
```

The planned `src/data`, `src/utils`, and `src/components` directories do not exist yet.

## Implementation notes

- The prototype is intended to use local mock data only.
- Application state is intended to live in memory; reloading resets it.
- There is no backend, authentication, database, API, or persistent storage.
- There is no router; navigation is planned as in-memory view state.
- Design tokens are defined once in `src/index.css` and consumed through Tailwind utilities.

## AI tools used

- OpenCode, an AI coding agent, was used for documentation, Git setup, and Tailwind configuration.
- Model: DeepSeek V4.1 Flash.

## Limitations and future improvements

- The application UI is not implemented; `src/App.jsx` is still the Vite starter.
- No persistence, routing, or multi-user support is planned for the prototype.
- There is no test framework; verification is manual plus lint and build.
- Next steps: build the components and data layer, implement the checklist and progress flow, then verify accessibility, responsiveness, and the acceptance criteria in `SPEC.md`.
