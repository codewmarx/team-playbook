import { SOP_CATEGORIES } from "../data/sops.js";
import { SopCard } from "./SopCard.jsx";

const FILTERS = ["All", ...SOP_CATEGORIES];

export function LibraryView({
  headingRef,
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

  return (
    <div className="mx-auto w-full max-w-page px-5 sm:px-8 lg:px-10">
      <div className="border-b border-line py-12 sm:py-16">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-label text-muted">
          <span aria-hidden="true" className="h-0.5 w-6 bg-orange-600" />
          Your team knowledge hub
        </div>
        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-3xl font-bold tracking-tight text-ink focus:outline-none"
            >
              Good work starts here
              <span
                aria-hidden="true"
                className="ml-1 inline-block size-2 rounded-full bg-orange-600 align-baseline"
              />
            </h1>
            <p className="mt-4 text-base text-ink">
              All the how-tos, helpful steps, and shared knowledge your team
              needs to do great work.
            </p>
          </div>
          <div className="hidden items-center gap-3 text-xs font-semibold text-muted lg:flex">
            <span aria-hidden="true" className="h-9 w-px bg-orange-600" />
            <span>
              Less guesswork.
              <br />
              More great work.
            </span>
          </div>
        </div>
      </div>

      <section aria-labelledby="library-heading" className="py-10 sm:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-label text-muted">
              The playbook
            </div>
            <h2
              id="library-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-ink"
            >
              SOP Library
            </h2>
            <p className="mt-2 text-sm text-muted">
              Find the right process, right when you need it.
            </p>
          </div>
          <span className="hidden whitespace-nowrap text-xs font-semibold uppercase tracking-label text-muted sm:inline">
            8 guides / one team
          </span>
        </div>

        <div className="mt-6 flex h-12 w-full max-w-xl items-center gap-3 rounded-control border border-line bg-surface px-4 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-navy-900">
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
            type="search"
            placeholder="Search for a process, topic, or team..."
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="h-full w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              onClick={onClearQuery}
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

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <span className="text-xs font-semibold uppercase tracking-label text-muted">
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
                  className={`min-h-11 rounded-control border px-4 text-sm font-semibold transition-colors duration-150 ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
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

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <p aria-live="polite">
            <span className="font-semibold text-ink">{count}</span> of{" "}
            {totalCount} SOPs
          </p>
          <span
            aria-hidden="true"
            className="hidden items-center gap-1.5 whitespace-nowrap text-xs font-semibold uppercase tracking-label text-muted sm:inline-flex"
          >
            Explore the library
            <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
              <path
                d="M12 5v14m0 0 6-6m-6 6-6-6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        {count > 0 ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sops.map((sop) => (
              <SopCard
                key={sop.id}
                sop={sop}
                checkedCount={getProgress(sop.id)}
                onOpen={() => onOpenSop(sop.id)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-card border border-dashed border-line bg-surface px-6 py-14 text-center">
            <h3 className="text-lg font-semibold text-ink">
              No SOPs match those filters.
            </h3>
            <p className="mt-2 text-sm text-muted">
              Try a different search or choose another category.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-4 min-h-11 rounded-control px-4 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
            >
              Clear search and filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
