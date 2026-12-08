# Team Playbook — Architecture

## Stack and constraints

- React 19 function components, JavaScript/JSX, Vite 8, Tailwind CSS v4, Oxlint.
- Static local mock data; interactive state uses `useState` in `App`.
- Two views in one page: Library and SOP detail.
- No backend, authentication, network, persistence, URL routing, or browser history.
- No state-management, router, component, icon, animation, date, or test library.

Product behavior is owned by `SPEC.md`; visual values by `DESIGN.md`.

## Tailwind CSS v4 setup

- Dependencies: `tailwindcss` and `@tailwindcss/vite` (see `package.json`).
- `vite.config.js` registers `react()` and `tailwindcss()`, preserving the React plugin and devtools (`apply: 'serve'`).
- `src/index.css` begins with `@import "tailwindcss";`, followed by the Geist Sans `@font-face` declaration and the `@theme` tokens.
- No `tailwind.config.js`, PostCSS, Autoprefixer, or Tailwind v3 `@tailwind` directives.

## Project structure

```text
src/
├── main.jsx
├── App.jsx
├── index.css
├── data/
│   └── sops.js
├── utils/
│   ├── searchSops.js
│   └── progress.js
└── components/
    ├── Header.jsx
    ├── LibraryView.jsx
    ├── SopCard.jsx
    ├── SopDetailView.jsx
    ├── ProgressSummary.jsx
    ├── Checklist.jsx
    └── CompletionPanel.jsx
```

- `src/index.css` owns Tailwind, the `@theme` tokens, the Geist Sans `@font-face`, and minimal base styles.
- Scaffold assets in `src/assets/` and `public/` are unused and left in place.

## Components

| Component | Responsibility |
| --- | --- |
| `App` | Owns state, derives view data, handles navigation and updates, renders the active view. |
| `Header` | Static brand mark and wordmark; no navigation or account chrome. |
| `LibraryView` | Introduction, search, category chips, result count, card grid, empty state. |
| `SopCard` | One SOP summary and its card progress. |
| `SopDetailView` | Back action, metadata, summary, progress, checklist, completion panel. |
| `ProgressSummary` | Count, percentage, bar, and conditional reset action. |
| `Checklist` | Ordered native checkboxes and toggle callback. |
| `CompletionPanel` | Completion confirmation and return-to-Library action. |

Only `App` owns state. Keep child components presentational and callback-driven. Do not add Context, a store, or generic `Button`/`Card`/`Badge` wrappers.

## Mock data model

Data lives in `src/data/sops.js` and is read-only.

```js
export const SOP_CATEGORIES = [
  'Onboarding',
  'Engineering',
  'People & Culture',
  'Customer Support',
]

export const sops = [/* eight SOP objects; shape below */]
```

Each SOP has `id`, `title`, `summary`, `category` (one of `SOP_CATEGORIES`), `owner`, `updated`, `estimatedMinutes`, `tags`, and `steps` (3–6). Each step has `id`, `title`, and an optional `description`.

- `id` and step IDs are unique kebab-case strings.
- `updated` is a display-ready string; do not parse dates.
- `tags` are lowercase searchable keywords.
- Dataset counts and content rules are in `SPEC.md § Content requirements`.
- Completion state is never written back into `sops`.

## State and data flow

```js
const [selectedSopId, setSelectedSopId] = useState(null)
const [query, setQuery] = useState('')
const [category, setCategory] = useState('All')
const [completedBySop, setCompletedBySop] = useState({})
```

`completedBySop` maps SOP IDs to checked step IDs:

```js
{ [sopId]: [stepId, /* ...checked step IDs */] }
```

Key handlers in `App`: `openSop`, `returnToLibrary`, `toggleStep`, and `resetSop`. Search and filter changes call the `useState` setters directly, passed to `LibraryView` as callbacks.

Derive visible SOPs, the selected SOP, counts, percentages, and completion during render; do not store derived state.

```text
sops.js → App
query + category → filterSops() → LibraryView → SopCard
selectedSopId → SopDetailView → ProgressSummary / Checklist / CompletionPanel
completedBySop → progress helpers → detail progress + Library card progress
```

- `filterSops(sops, { query, category })` implements `SPEC.md § F2`; results keep mock-data order.
- `progress.js` provides completed count, rounded percentage, and completion helpers.
- `toggleStep` and `resetSop` update only the relevant SOP’s checked IDs.

## Navigation and focus

- `selectedSopId === null` renders the Library; a valid ID renders detail; an unknown ID falls back to the Library.
- There is no router or URL synchronization. Reload returns to the initial Library.
- Opening an SOP starts its detail view at the top and moves focus to the detail heading.
- Return to the Library by restoring the scroll position saved when the SOP was opened and focusing that SOP’s card. The initial Library visit starts at the top with no focus change.
- Do not restore browser history. Empty results remain in the Library view.

## Styling notes

- `src/index.css` owns `@import "tailwindcss";` and the `@theme` tokens from `DESIGN.md § Design tokens`.
- Use token-backed Tailwind utilities. Do not add a second token source, `tailwind.config.js`, or PostCSS.
- Styling rules, custom CSS exceptions, and the progress-width inline exception are in `AGENTS.md`.
