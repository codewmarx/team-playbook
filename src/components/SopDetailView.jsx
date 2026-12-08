import { Checklist } from './Checklist.jsx'
import { CompletionPanel } from './CompletionPanel.jsx'
import { ProgressSummary } from './ProgressSummary.jsx'

export function SopDetailView({
  headingRef,
  sop,
  checkedStepIds,
  onBack,
  onToggleStep,
  onReset,
}) {
  const total = sop.steps.length
  const completed = checkedStepIds.length
  const complete = total > 0 && completed >= total

  const metadata = [
    { label: 'Owner', value: sop.owner },
    { label: 'Last updated', value: sop.updated },
    { label: 'Est. time', value: `${sop.estimatedMinutes} min` },
    { label: 'Steps', value: `${total} steps` },
  ]

  return (
    <div className="mx-auto w-full max-w-detail px-5 py-8 sm:px-8 sm:py-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors duration-150 ease-standard hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="size-4"
        >
          <path
            d="M19 12H5m0 0 6-6m-6 6 6 6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back to library
      </button>

      <article>
        <header className="mt-6 border-b border-line pb-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-0.5 w-6 bg-orange-600" />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-label text-ink">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-orange-600"
              />
              {sop.category}
            </span>
          </div>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="mt-4 text-3xl font-bold tracking-tight text-ink focus:outline-none"
          >
            {sop.title}
          </h1>
          <p className="mt-4 max-w-prose text-base text-ink">{sop.summary}</p>

          <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {metadata.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold uppercase tracking-label text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <ProgressSummary
          completed={completed}
          total={total}
          onReset={onReset}
        />

        <div className="mt-8">
          <div className="text-xs font-semibold uppercase tracking-label text-muted">
            Let&apos;s get started
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            Your checklist
          </h2>
          <p className="mt-2 text-sm text-muted">
            Work through each step at your own pace.
          </p>
        </div>

        <div className="mt-4">
          <Checklist
            steps={sop.steps}
            checkedStepIds={checkedStepIds}
            onToggleStep={onToggleStep}
          />
        </div>

        {complete && (
          <CompletionPanel sopTitle={sop.title} onBack={onBack} />
        )}
      </article>
    </div>
  )
}
