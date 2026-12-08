import { progressPercent } from "../utils/progress.js";

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightMatches(text, term) {
  if (!term) return text;

  const parts = text.split(new RegExp(`(${escapeRegExp(term)})`, "gi"));

  return parts.map((part, index) =>
    part.toLowerCase() === term.toLowerCase() ? (
      <mark
        key={index}
        className="rounded-sm bg-orange-50 px-0.5 font-medium text-ink"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function SopCard({ sop, cardRef, checkedCount = 0, query = "", onOpen }) {
  const total = sop.steps.length;
  const percent = progressPercent(checkedCount, total);
  const started = checkedCount > 0;
  const complete = checkedCount >= total;

  const term = query.trim().toLowerCase();
  const titleId = `${sop.id}-title`;
  const summaryId = `${sop.id}-summary`;
  const progressId = `${sop.id}-progress`;
  const matchId = `${sop.id}-match`;

  let matchLine = null;

  if (term && !sop.title.toLowerCase().includes(term)) {
    const stepIndex = sop.steps.findIndex((step) =>
      step.title.toLowerCase().includes(term),
    );
    const summaryIndex = sop.summary.toLowerCase().indexOf(term);
    const tag = sop.tags?.find((item) => item.toLowerCase().includes(term));

    if (stepIndex >= 0) {
      matchLine = (
        <>
          Matches step {stepIndex + 1}:{" "}
          {highlightMatches(sop.steps[stepIndex].title, query.trim())}
        </>
      );
    } else if (summaryIndex > 90) {
      const start = Math.max(0, summaryIndex - 30);
      const snippet = sop.summary.slice(start, summaryIndex + term.length + 40);
      matchLine = (
        <>
          Matches summary: {start > 0 ? "…" : ""}
          {highlightMatches(snippet.trim(), query.trim())}…
        </>
      );
    } else if (tag) {
      matchLine = <>Matches tag: {highlightMatches(tag, query.trim())}</>;
    }
  }

  const describedBy = [
    summaryId,
    started ? progressId : null,
    matchLine ? matchId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      ref={cardRef}
      onClick={onOpen}
      aria-labelledby={titleId}
      aria-describedby={describedBy}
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

      <span id={titleId} className="mt-5 block text-lg font-semibold text-ink">
        {highlightMatches(sop.title, query.trim())}
      </span>
      <span id={summaryId} className="mt-2 line-clamp-2 text-sm text-muted">
        {highlightMatches(sop.summary, query.trim())}
      </span>
      {matchLine && (
        <span id={matchId} className="mt-2 block text-xs text-muted">
          {matchLine}
        </span>
      )}

      <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm text-muted">
        <span className="min-w-0 truncate">{sop.owner}</span>
        <span className="whitespace-nowrap">
          {sop.estimatedMinutes} min · {total} steps
        </span>
      </span>

      {started && (
        <span className="mt-3 block">
          <span
            id={progressId}
            className="flex items-center justify-between gap-3 text-xs"
          >
            <span className="font-medium text-ink">
              {complete
                ? "Completed"
                : `${checkedCount} of ${total} steps complete`}
            </span>
            <span className="text-muted">{percent}%</span>
          </span>
          <span
            aria-hidden="true"
            className="mt-2 block h-2 overflow-hidden rounded-full bg-line"
          >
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
