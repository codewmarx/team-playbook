export function Checklist({ steps, checkedStepIds, onToggleStep }) {
  return (
    <ol className="list-none overflow-hidden rounded-card border border-line bg-surface p-0">
      {steps.map((step, index) => {
        const checked = checkedStepIds.includes(step.id)

        return (
          <li key={step.id} className="border-b border-line last:border-b-0">
            <label
              className={`flex min-h-12 cursor-pointer items-start gap-3 px-4 py-4 transition-colors duration-150 ease-standard sm:px-6 ${
                checked ? 'bg-canvas' : 'bg-surface'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleStep(step.id)}
                className="mt-1 size-5 shrink-0 accent-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
              />
              <span className="w-6 shrink-0 pt-0.5 text-xs font-semibold tabular-nums text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block text-base font-medium ${
                    checked ? 'text-muted line-through' : 'text-ink'
                  }`}
                >
                  {step.title}
                </span>
                {step.description && (
                  <span className="mt-1 block text-sm text-muted">
                    {step.description}
                  </span>
                )}
              </span>
              <span
                className={`whitespace-nowrap pt-0.5 text-xs font-semibold ${
                  checked ? 'text-ink' : 'text-muted'
                }`}
              >
                {checked ? 'Done' : 'To do'}
              </span>
            </label>
          </li>
        )
      })}
    </ol>
  )
}
