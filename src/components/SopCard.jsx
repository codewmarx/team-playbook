import { progressPercent } from "../utils/progress.js";

export function SopCard({ sop, cardRef, checkedCount = 0, onOpen }) {
  const total = sop.steps.length;
  const percent = progressPercent(checkedCount, total);
  const started = checkedCount > 0;
  const complete = checkedCount >= total;

  return (
    <button
      type="button"
      ref={cardRef}
      onClick={onOpen}
      className="flex h-full w-full flex-col rounded-card border border-line bg-surface p-6 text-left shadow-card transition-colors duration-150 ease-standard hover:border-navy-700 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-label text-ink">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-orange-600"
          />
          {sop.category}
        </span>
        <span aria-hidden="true" className="text-muted">
          <svg viewBox="0 0 24 24" fill="none" className="size-4">
            <path
              d="M7 17 17 7M9 7h8v8"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>

      <span className="mt-5 block text-lg font-semibold text-ink">
        {sop.title}
      </span>
      <span className="mt-2 line-clamp-2 text-sm text-muted">
        {sop.summary}
      </span>

      <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm text-muted">
        <span className="min-w-0 truncate">{sop.owner}</span>
        <span className="whitespace-nowrap">
          {sop.estimatedMinutes} min · {total} steps
        </span>
      </span>

      {started && (
        <span className="mt-3 block">
          <span className="flex items-center justify-between gap-3 text-xs">
            <span className="font-medium text-ink">
              {complete
                ? "Completed"
                : `${checkedCount} of ${total} steps complete`}
            </span>
            <span className="text-muted">{percent}%</span>
          </span>
          <span className="mt-2 block h-2 overflow-hidden rounded-full bg-line">
            <span
              className="block h-full rounded-full bg-orange-700 transition-all duration-150 ease-standard"
              style={{ width: `${percent}%` }}
            />
          </span>
        </span>
      )}
    </button>
  );
}
