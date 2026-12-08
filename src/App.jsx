import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Header } from './components/Header.jsx'
import { LibraryView } from './components/LibraryView.jsx'
import { SopDetailView } from './components/SopDetailView.jsx'
import { sops } from './data/sops.js'
import { filterSops } from './utils/searchSops.js'

export default function App() {
  const [selectedSopId, setSelectedSopId] = useState(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [completedBySop, setCompletedBySop] = useState({})

  const headingRef = useRef(null)
  const previousViewId = useRef(null)
  const libraryScrollY = useRef(0)
  const restoreLibraryScroll = useRef(false)
  const sopCardRefs = useRef({})
  const lastOpenedSopId = useRef(null)

  const selectedSop =
    sops.find((sop) => sop.id === selectedSopId) ?? null
  const activeViewId = selectedSop ? selectedSop.id : null

  const visibleSops = filterSops(sops, { query, category })
  const checkedStepIds = selectedSop
    ? completedBySop[selectedSop.id] ?? []
    : []

  useEffect(() => {
    if (previousViewId.current === activeViewId) return

    previousViewId.current = activeViewId

    const triggerCard =
      activeViewId === null && lastOpenedSopId.current
        ? sopCardRefs.current[lastOpenedSopId.current]
        : null

    if (triggerCard) {
      triggerCard.focus({ preventScroll: true })
      return
    }

    headingRef.current?.focus({ preventScroll: true })
  }, [activeViewId])

  useLayoutEffect(() => {
    if (!restoreLibraryScroll.current) return

    restoreLibraryScroll.current = false
    window.scrollTo({ top: libraryScrollY.current })
  }, [activeViewId])

  function openSop(sopId) {
    lastOpenedSopId.current = sopId
    libraryScrollY.current = window.scrollY
    setSelectedSopId(sopId)
    window.scrollTo({ top: 0 })
  }

  function returnToLibrary() {
    restoreLibraryScroll.current = true
    setSelectedSopId(null)
  }

  function toggleStep(sopId, stepId) {
    setCompletedBySop((current) => {
      const checked = current[sopId] ?? []
      const next = checked.includes(stepId)
        ? checked.filter((id) => id !== stepId)
        : [...checked, stepId]

      return { ...current, [sopId]: next }
    })
  }

  function resetSop(sopId) {
    setCompletedBySop((current) => ({ ...current, [sopId]: [] }))
  }

  function getProgress(sopId) {
    return (completedBySop[sopId] ?? []).length
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-surface focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-navy-900 focus:shadow-card focus:outline-2 focus:outline-offset-2 focus:outline-navy-900"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="flex-1">
        {selectedSop ? (
          <SopDetailView
            headingRef={headingRef}
            sop={selectedSop}
            checkedStepIds={checkedStepIds}
            onBack={returnToLibrary}
            onToggleStep={(stepId) => toggleStep(selectedSop.id, stepId)}
            onReset={() => resetSop(selectedSop.id)}
          />
        ) : (
          <LibraryView
            headingRef={headingRef}
            cardRefs={sopCardRefs}
            sops={visibleSops}
            query={query}
            category={category}
            totalCount={sops.length}
            onQueryChange={setQuery}
            onClearQuery={() => setQuery('')}
            onCategoryChange={setCategory}
            onClearFilters={() => {
              setQuery('')
              setCategory('All')
            }}
            onOpenSop={openSop}
            getProgress={getProgress}
          />
        )}
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex w-full max-w-page flex-col gap-1 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span className="text-xs font-semibold text-ink sm:text-sm">Team Playbook</span>
          <span className="text-xs text-muted sm:text-sm">
            Standard operating procedures for distributed teams.
          </span>
        </div>
      </footer>
    </div>
  )
}
