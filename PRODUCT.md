# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Distributed team members in any role, working mid-task and reaching for a documented process instead of asking a colleague. The prototype assumes one anonymous, English-speaking user in a modern evergreen browser, with no accounts or roles.

## Product Purpose

Team Playbook is a searchable SOP library: a team member finds a documented procedure, follows its ordered checklist, and confirms completion in one flow. Success means find fast, act clearly, and show progress, so the latest process is used without asking around.

## Positioning

A self-serve, local-first SOP library that combines discovery, execution, and completion tracking in a single session. Process knowledge lives beside the checklist that proves it was followed, rather than in scattered documents or chat threads.

## Operating Context

Used in the browser during everyday work across distributed, remote-friendly teams. Eight realistic SOPs span Onboarding, Engineering, People & Culture, and Customer Support. Search, category filters, checklist progress, and the selected view live in memory for the tab session; reload returns to the initial Library. Returning from an SOP restores the previous Library scroll position.

## Capabilities and Constraints

- Exactly eight SOPs, two per category; each has 3-6 ordered steps, metadata, and optional step descriptions.
- Case-insensitive search across titles, summaries, categories, tags, and step titles, combined with category filtering; no ranking, fuzzy matching, or suggestions.
- SOP detail with category, owner, last-updated date, estimated time, step count, summary, and a native-checkbox checklist.
- Live completed count, percentage, progress bar, reset at one or more checks, and automatic completion confirmation at 100 percent.
- Session-only state: no backend, authentication, accounts, database, API, network content, analytics, routing, deep links, browser history, or storage.
- Local mock data only; no content management, editing, comments, sharing, export, or print layout.
- UI stack: React 19, Vite 8, JavaScript/JSX, Tailwind CSS v4. Self-hosted Geist Sans; no external font requests, images, or icon libraries.

## Brand Commitments

The product name is "Team Playbook." Voice is professional, plain, second person, and sentence case, with direct verbs and no emojis or exclamation marks. No logo suite or real customer assets exist.

## Product Principles

1. **Find fast:** search, filters, and short cards get someone to the right process quickly.
2. **Act clearly:** steps are imperative, ordered, and free of company-specific invention.
3. **Show progress:** counts, percentage, and completion feedback make progress visible at a glance.
4. **Stay local-first:** the prototype remains self-contained, dependency-light, and honest about mock content.

## Accessibility & Inclusion

Keyboard-operable flow with visible focus, native checkboxes, progressbar semantics, polite live regions, reduced-motion support, and no horizontal scroll at 375px or 200% zoom. Focus moves to the new view heading when a view opens and returns to the originating card when coming back. No formal conformance level is recorded.
