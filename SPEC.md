# Team Playbook — Product Specification

## Product summary

Team Playbook is a searchable SOP library for distributed teams. Team members find a documented procedure, follow its steps, and confirm completion without asking around for the latest process.

Prototype goal: **browse or search SOPs → open an SOP → complete its checklist → see progress and confirmation.** The guiding principles are find fast, act clearly, and show progress.

This document owns product behavior and scope. Implementation structure, design values, and commands belong in `ARCHITECTURE.md`, `DESIGN.md`, and `AGENTS.md`.

## Terms

- **SOP (procedure):** A documented workflow with ordered steps.
- **Library:** The landing view with all SOPs, search, and category filters.
- **SOP detail:** The view for one SOP, including metadata and its checklist.
- **Step:** One checklist item inside an SOP.
- **Session:** The current tab lifetime. Filters and progress exist only in memory.

## User journey

1. **Land:** The Library shows the header, introduction, search, category filters, and all eight SOP cards.
2. **Find:** Search, select a category, or combine both. The result count updates; no matches shows an empty state.
3. **Open:** Selecting a card replaces the Library with the SOP detail, including metadata and checklist.
4. **Work:** Checking steps updates the completed count, percentage, and progress bar immediately.
5. **Complete:** At 100%, an inline confirmation names the SOP. Unchecking a step hides it.
6. **Return:** Back to the Library preserves filters and progress; reopening an SOP preserves its checks for the session.

## MVP features

### F1. Library

- Exactly eight SOPs are available.
- The Library includes a short introduction, search field, category filters, and result count.
- Each card shows title, summary, category, estimated time, step count, and progress when started or complete.
- Cards follow mock-data order. There is no sorting control.

### F2. Search and category filtering

- Search is case-insensitive across title, summary, category, tags, and step titles.
- Categories: **All**, **Onboarding**, **Engineering**, **People & Culture**, **Customer Support**.
- Query and category combine. Selecting All clears only the category; the search clear action clears only the query.
- The count reads “x of 8 SOPs.” No matches shows an empty state whose action clears both query and category.
- Search is synchronous: no debounce, ranking, fuzzy matching, or suggestions.

### F3. SOP detail

- The view shows a back action, category, owner, last-updated date, estimated time, step count, title, summary, and ordered checklist.
- A first-time SOP has no checked steps; reopening one in the same session restores its checks.
- The detail is a single column with no tabs, sidebar, comments, or related content.

### F4. Checklist and progress

- Every step is a native checkbox with a visible label.
- Check/uncheck updates the completed count, percentage, and bar immediately.
- Percentage is completed steps divided by total steps, rounded to the nearest whole number.
- Reset appears when at least one step is checked and clears all checks for the open SOP.
- Steps are not validated, timed, or assigned.

### F5. Completion confirmation

- Completion is automatic at 100%; there is no submit button.
- An inline panel names the completed SOP and includes a return-to-Library action.
- The confirmation uses a polite live status region.
- Unchecking any step removes the confirmation.

### F6. Session continuity

- Query, category, and completion state live in memory while the app is open.
- Returning to the Library preserves filters and shows card progress or a completed status.
- Reloading resets all state to the initial Library. Nothing is written to storage.

## Content requirements

- Exactly **8 SOPs**, with **2 per category** across the four categories listed in F2.
- **3–6 steps** per SOP; at least one SOP has 5 or more steps.
- Realistic distributed-team scenarios with complete metadata, not placeholder text.
- Use the data shape in `ARCHITECTURE.md § Mock data model`; follow the copy guidance in `DESIGN.md § Copy`.

## Exclusions

- **Platform:** No backend, authentication, accounts, roles, database, API, network content, analytics, or telemetry.
- **Persistence and navigation:** No storage of any kind, URL routing, deep links, shareable SOP URLs, or browser back/forward support.
- **Content management:** No SOP creation, editing, deletion, publishing, versioning, admin view, favorites, comments, ratings, sharing, export, or print layout.
- **Search extras:** No ranking, fuzzy matching, autocomplete, suggestions, pagination, or sorting controls.
- **UI extras:** No dark mode, themes, localization, RTL, external fonts, stock photos, icon libraries, or third-party UI components.
- **Integrations:** No notifications, reminders, email, calendar, or native mobile app.

## Acceptance criteria

- **AC-01 — Library loads:** First load shows the header, 8 cards, search, 5 filters, and result count. Cards show title, summary, category, estimated time, and step count.
- **AC-02 — Search:** Case-insensitive search matches title, summary, category, tags, or step titles; the count updates. Clearing search restores category-filtered results.
- **AC-03 — Combined filters:** A category shows only its SOPs; query and category apply together. All removes only the category constraint.
- **AC-04 — Empty state:** A no-match combination shows the empty state; its action restores all 8 SOPs and resets query and category.
- **AC-05 — SOP detail:** A card opens the correct title, summary, metadata, and steps; a first-time SOP is unchecked.
- **AC-06 — Progress updates:** Check/uncheck immediately updates the checkbox, “x of y steps complete,” percentage, and bar.
- **AC-07 — Completion:** The final step shows the inline confirmation naming the SOP; unchecking hides it.
- **AC-08 — Continuity:** Back preserves query and category; cards show progress or completion; reopening preserves checks.
- **AC-09 — Reset:** Reset clears the open SOP, hides its confirmation, and returns its card progress to zero.
- **AC-10 — Accessibility:** The flow is keyboard-operable with visible focus. Focus moves to the new view heading when a view opens and returns to the card that opened the SOP; checkboxes are native; progress uses progressbar semantics; result and completion changes use live regions.
- **AC-11 — Responsive:** At 375px, 768px, and 1280px there is no horizontal scroll, cards reflow 1/2/3 columns, detail stays readable, and targets are usable.
- **AC-12 — Local-only:** Content comes from local mock data with no content network requests; no uncaught console errors occur.

## Assumptions

- One anonymous user; English-only interface.
- Modern evergreen browser with JavaScript enabled.
- In-memory state is acceptable; reload resets the prototype.
- Mock content is authored locally in `src/data/sops.js`; no content-management workflow is required.
