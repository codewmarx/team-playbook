export function CompletionPanel({ sopTitle, onBack }) {
  return (
    <section
      aria-labelledby="completion-heading"
      className="mt-6 rounded-card bg-navy-900 p-6 text-white sm:p-8"
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-navy-900"
        >
          <svg viewBox="0 0 24 24" fill="none" className="size-5">
            <path
              d="m5 12.5 4.2 4.2L19 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div role="status">
          <h2
            id="completion-heading"
            className="text-lg font-semibold text-white"
          >
            You completed {sopTitle}.
          </h2>
          <p className="mt-1 text-sm text-white">
            The checklist is complete. You can return to the library.
          </p>
        </div>
      </div>
      <div className="mt-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center justify-center rounded-control bg-surface px-5 text-sm font-semibold text-navy-900 transition-colors duration-150 ease-standard hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        >
          Back to library
        </button>
      </div>
    </section>
  )
}
