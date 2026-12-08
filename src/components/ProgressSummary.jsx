import { progressPercent } from '../utils/progress.js'

export function ProgressSummary({ completed, total, onReset }) {
  const percent = progressPercent(completed, total)

  return (
    <section
      aria-labelledby="progress-heading"
      className="mt-8 rounded-control border border-line bg-surface p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="progress-heading"
            className="text-lg font-semibold text-ink"
          >
            Your progress
          </h2>
          <p className="mt-1 text-sm text-muted">
            {completed} of {total} steps complete
          </p>
        </div>
        <div className="flex items-center gap-4">
          {completed > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="min-h-11 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
            >
              Reset checklist
            </button>
          )}
          <span className="text-2xl font-semibold tracking-tight text-ink">
            {percent}
            <span className="text-base">%</span>
          </span>
        </div>
      </div>
      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label="Checklist progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={percent}
        aria-valuetext={`${completed} of ${total} steps complete`}
      >
        <div
          className="h-full rounded-full bg-orange-700 transition-all duration-150 ease-standard"
          style={{ width: `${percent}%` }}
        />
      </div>
    </section>
  )
}
