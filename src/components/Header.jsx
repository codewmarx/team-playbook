export function Header() {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex min-h-16 w-full max-w-page items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <div className="flex min-h-11 items-center gap-3">
          <span
            className="flex size-9 items-center justify-center rounded-control bg-navy-900 text-white"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-6">
              <path
                d="M5 6.5h10a4 4 0 0 1 4 4v7H9a4 4 0 0 1-4-4v-7Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M9 10h6M9 13h4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M5 6.5h10"
                className="stroke-orange-500"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-base font-semibold text-ink">
            Team <span className="font-normal">Playbook</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block size-1.5 rounded-full bg-orange-600 align-middle"
            />
          </span>
        </div>
        <div className="hidden items-center gap-2.5 text-xs font-semibold text-muted sm:flex">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-orange-600"
          />
          A little clarity goes a long way
        </div>
      </div>
    </header>
  );
}
