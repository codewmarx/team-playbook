export function filterSops(sops, { query = '', category = 'All' } = {}) {
  const term = query.trim().toLowerCase()

  return sops.filter((sop) => {
    if (category !== 'All' && sop.category !== category) {
      return false
    }

    if (!term) {
      return true
    }

    const haystack = [
      sop.title,
      sop.summary,
      sop.category,
      ...(sop.tags ?? []),
      ...sop.steps.map((step) => step.title),
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(term)
  })
}
