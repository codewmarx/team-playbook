# Team Playbook — Design System

## Direction

- Professional, people-first, and calm: strong navy type, white surfaces, thin borders, generous whitespace.
- Light interface with one warm accent. Orange is a small minority of any view, never a second dominant color.
- Typography, spacing, and restrained borders create hierarchy. No gradients, glassmorphism, or heavy shadows.
- Original interface: borrow only the general SOP-library concept, not Whale’s branding, layout, copy, or assets.
- Brand: “Team Playbook” wordmark plus a small inline page-stack mark. No external images or account chrome.

## Color

| Token | Value | Role |
| --- | --- | --- |
| `navy-900` | `#0F2537` | Primary text, primary buttons, completion panel |
| `navy-700` | `#1E3A52` | Primary hover and secondary emphasis |
| `orange-500` | `#F97316` | Brand accent and icons on navy |
| `orange-600` | `#EA580C` | Small non-text indicators on light surfaces |
| `orange-700` | `#C2410C` | Progress fill on the neutral track |
| `orange-50` | `#FFF7ED` | Soft badge and hover backgrounds |
| `canvas` | `#F8FAFC` | Page background |
| `surface` | `#FFFFFF` | Cards, header, inputs |
| `line` | `#E2E8F0` | Borders and dividers |
| `ink` | `#0F2537` | Default text |
| `muted` | `#475569` | Secondary text and metadata |

Rules:

- Navy and white carry the interface. Selected chips use navy with white text; unselected chips use surface, line, and ink.
- Never place white text on orange or use orange for small text on white.
- Use one badge treatment for all categories: `orange-50` background, ink text, small `orange-600` dot.
- Use navy, white, and orange for completion. Do not add green or a separate success palette.
- Key contrast: ink/white 15.6:1, white/navy 15.6:1, orange-500/navy 5.6:1, orange-700/white 5.2:1. White on orange-500 is 2.8:1 and prohibited.

## Design tokens

All tokens live in one `@theme` block in `src/index.css`. Tailwind generates utilities from these names; do not duplicate values in components.

```css
@import "tailwindcss";

@theme {
  --color-ink: #0f2537;
  --color-muted: #475569;
  --color-canvas: #f8fafc;
  --color-surface: #ffffff;
  --color-line: #e2e8f0;

  --color-navy-900: #0f2537;
  --color-navy-700: #1e3a52;
  --color-orange-500: #f97316;
  --color-orange-600: #ea580c;
  --color-orange-700: #c2410c;
  --color-orange-50: #fff7ed;

  --font-sans:
    "Geist Sans", system-ui, -apple-system, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, sans-serif;
  --text-xs: 0.75rem;
  --text-xs--line-height: 1rem;
  --text-sm: 0.875rem;
  --text-sm--line-height: 1.25rem;
  --text-base: 1rem;
  --text-base--line-height: 1.625rem;
  --text-lg: 1.125rem;
  --text-lg--line-height: 1.625rem;
  --text-xl: 1.5rem;
  --text-xl--line-height: 2rem;
  --text-2xl: 2rem;
  --text-2xl--line-height: 2.5rem;
  --text-3xl: clamp(1.875rem, 4vw, 2.75rem);
  --text-3xl--line-height: 1.1;
  --tracking-label: 0.08em;

  --radius-control: 0.625rem;
  --radius-card: 1rem;
  --shadow-card: 0 1px 2px rgb(15 37 55 / 0.06);
  --shadow-card-hover: 0 12px 28px rgb(15 37 55 / 0.1);
  --container-page: 70rem;
  --container-detail: 48rem;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
}
```

Do not add a second token source, `tailwind.config.js`, or PostCSS configuration.

## Typography

Geist Sans, self-hosted locally, with system UI fallbacks. No external font requests.

The font file is `public/fonts/geist-font/Geist/webfonts/Geist[wght].woff2` (a WOFF2 variable font with a `wght` axis of 100–900, default 400). Declare it in `src/index.css` before `@theme`:

```css
@font-face {
  font-family: "Geist Sans";
  src: url("/fonts/geist-font/Geist/webfonts/Geist%5Bwght%5D.woff2")
    format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
```

Do not add Google Fonts, CDN font links, Next.js font helpers, or any other font package; the font must load locally with no external requests.

| Role | Utilities |
| --- | --- |
| Page title | `text-3xl font-bold tracking-tight text-ink` |
| Section title | `text-2xl font-semibold tracking-tight text-ink` |
| Card/panel title | `text-lg font-semibold text-ink` |
| Body | `text-base text-ink` |
| Secondary and metadata | `text-sm text-muted` |
| Label | `text-xs font-semibold uppercase tracking-label text-muted` |
| Buttons and chips | `text-sm font-semibold` |

- Use weights 400, 500, 600, and 700; body is 400 and controls are 600.
- Keep paragraphs within `max-w-prose` and detail content within `max-w-detail`.
- Do not use all-caps for sentences or long labels.

## Layout and responsive

- Page container: `mx-auto w-full max-w-page px-5 sm:px-8 lg:px-10`.
- Header: static white surface, 1px bottom border, at least 64px tall. Mark is 36px; wordmark uses `text-base font-semibold`.
- Library intro: left-aligned, `max-w-2xl`. Search is up to `max-w-xl` and 48px high; chips wrap below it.
- Result count sits above a `grid gap-5 sm:grid-cols-2 lg:grid-cols-3` card grid. The empty state replaces the grid but keeps filters visible.
- Detail: single column, `mx-auto w-full max-w-detail`. Back action precedes metadata; progress precedes checklist; completion follows checklist.
- No sidebar, sticky rail, tabs, or two-column detail layout.

| Width | Behavior |
| --- | --- |
| `< 640px` | One card column, 20px gutters, wrapping chips and metadata |
| `640–1023px` | Two card columns, 32px gutters |
| `≥ 1024px` | Three card columns, 40px gutters, 1120px Library maximum |

At 375px and at 200% zoom, content must remain readable with no horizontal scroll. Use CSS reflow, not JavaScript breakpoints.

## Patterns

| Pattern | Requirement |
| --- | --- |
| Primary button | Navy background, white text, `rounded-control`, `min-h-11`, navy focus outline |
| Secondary button | Surface background, line border, ink text, `min-h-11` |
| Quiet action | Text-only reset/back action, navy text, underline on hover, 44px target |
| Search | 48px field, visible or visually hidden label, decorative magnifier, 44px clear button |
| Filter chip | `rounded-full`, `min-h-11`; selected navy/white, unselected surface/line; use `aria-pressed` |
| Category badge | `orange-50` background, ink text, `orange-600` dot, uppercase label |
| SOP card | Whole card is a button; white surface, line border, 24px padding, `shadow-card`; title, summary, metadata, progress |
| Progress | `h-2` line track, orange-700 fill, inline percentage width; show count and percentage |
| Checklist row | Native checkbox with label, `min-h-12`, line border; checked row uses canvas background |
| Completion panel | Navy panel, white text, orange icon disc, white action button, orange focus outline |
| Empty state | Dashed border, centered copy, one action to clear search and filters |
| Skip link | Hidden until focused; jumps to `<main id="main">` |

Use documented token utilities rather than arbitrary values. Keep semantic markup and token-backed utilities so components remain easy to regenerate.

## Accessibility

Target WCAG 2.1 AA.

- Use a skip link, one `<h1>` per view, and a logical heading order.
- Use native `<button>`, `<input type="checkbox">`, and `<label>` elements.
- Show a 2px offset focus outline: navy on light surfaces, orange on navy surfaces.
- Keep interactive targets at least 44×44px.
- Announce filter result counts with `aria-live="polite"`.
- Progress uses `role="progressbar"` with min, max, current, and human-readable `aria-valuetext`.
- Announce completion through a polite live status region; keep buttons outside that region.
- Never rely on color alone for checked, selected, category, or progress state.
- Move focus to the new view heading when opening a view, and return focus to the card that opened the SOP when coming back; programmatic focus shows no ring and does not scroll.
- Support 200% zoom and 375px width without horizontal scrolling.
- Respect `prefers-reduced-motion`.
- Give icon-only controls an accessible name; mark decorative icons `aria-hidden="true"`.

## Copy

- Use sentence case, second person, and direct verbs.
- Name outcomes and write steps as imperative actions. Keep summaries to one or two sentences.
- Do not use emojis, exclamation marks, or “click here.”
- Use “Back to library,” “Reset checklist,” “Clear search and filters,” and “2 of 4 steps complete.”
- Completion copy: “You completed [SOP title].” Empty state: “No SOPs match those filters.”

For v0 handoff, keep components semantic, token-based, and props-driven so they regenerate without bespoke classes.
