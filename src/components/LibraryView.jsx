import { useRef } from "react";
import { SOP_CATEGORIES } from "../data/sops.js";
import { SopCard } from "./SopCard.jsx";

const FILTERS = ["All", ...SOP_CATEGORIES];

export function LibraryView({
  headingRef,
  cardRefs,
  sops,
  query,
  category,
  totalCount,
  onQueryChange,
  onClearQuery,
  onCategoryChange,
  onClearFilters,
  onOpenSop,
  getProgress,
}) {
  const count = sops.length;
  const searchInputRef = useRef(null);
  const trimmedQuery = query.trim();

  let emptyHint = "Try a different search or choose another category.";

  if (trimmedQuery) {
    emptyHint =
      category === "All"
        ? `No matches for "${trimmedQuery}". Try a different search.`
        : `No matches in ${category} for "${trimmedQuery}". Try a different search or choose another category.`;
  }

  function handleClearQuery() {
    onClearQuery();
    searchInputRef.current?.focus();
  }

  function handleClearFilters() {
    onClearFilters();
    searchInputRef.current?.focus();
  }

  return (
    <>
      <div className="border-b border-line">
        <div className="mx-auto w-full max-w-page px-5 py-6 sm:px-8 sm:py-10 lg:px-10">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-label text-muted">
            <span aria-hidden="true" className="h-0.5 w-6 bg-orange-600" />
            The playbook
          </div>
          <div className="mt-2 max-w-2xl sm:mt-3">
            <h1
              id="library-heading"
              ref={headingRef}
              tabIndex={-1}
              className="text-3xl font-bold tracking-tight text-ink focus:outline-none"
            >
              SOP Library
              <span
                aria-hidden="true"
                className="ml-1 inline-block size-2 rounded-full bg-orange-600 align-baseline"
              />
            </h1>
            <p className="mt-2 text-base text-ink sm:mt-3">
              Find a process, follow its steps, and track your progress.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-page px-5 sm:px-8 lg:px-10">
        <section
          aria-labelledby="library-heading"
          className="pt-4 pb-10 sm:pt-6 sm:pb-12"
        >
          <div className="flex h-12 w-full max-w-xl items-center gap-3 rounded-control border border-line bg-surface px-4 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-navy-900">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="size-5 shrink-0 text-muted"
            >
              <circle
                cx="10.8"
                cy="10.8"
                r="6.3"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="m16 16 4 4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <label className="sr-only" htmlFor="sop-search">
              Search the SOP library
            </label>
            <input
              id="sop-search"
              ref={searchInputRef}
              type="search"
              placeholder="Search for a process, topic, or team..."
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              className="h-full w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-muted"
            />
            {query && (
              <button
                type="button"
                onClick={handleClearQuery}
                aria-label="Clear search"
                className="flex size-11 shrink-0 items-center justify-center rounded-control text-muted transition-colors duration-150 ease-standard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-4"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-center sm:gap-5">
            <span
              aria-hidden="true"
              className="hidden text-xs font-semibold uppercase tracking-label text-muted sm:inline"
            >
              Filter by
            </span>
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((item) => {
                const selected = category === item;

                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onCategoryChange(item)}
                    className={`min-h-11 rounded-card border px-4 text-sm font-semibold transition-colors duration-150 ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
                      selected
                        ? "border-navy-900 bg-navy-900 text-white"
                        : "border-line bg-surface text-ink hover:border-navy-700"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 text-sm text-muted sm:mt-6">
            <p aria-live="polite">
              <span className="font-semibold text-ink">{count}</span> of{" "}
              {totalCount} SOPs
            </p>
          </div>

          {count > 0 ? (
            <div className="mt-3 grid gap-5 sm:mt-4 sm:grid-cols-2 lg:grid-cols-3">
              {sops.map((sop) => (
                <SopCard
                  key={sop.id}
                  cardRef={(node) => {
                    if (node) {
                      cardRefs.current[sop.id] = node;
                    } else {
                      delete cardRefs.current[sop.id];
                    }
                  }}
                  sop={sop}
                  query={query}
                  checkedCount={getProgress(sop.id)}
                  onOpen={() => onOpenSop(sop.id)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-card border border-dashed border-line bg-surface px-6 py-14 text-center">
              <h2 className="text-lg font-semibold text-ink">
                No SOPs match those filters.
              </h2>
              <p className="mt-2 text-sm text-muted">{emptyHint}</p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-4 min-h-11 rounded-control px-4 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              >
                Clear search and filters
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
