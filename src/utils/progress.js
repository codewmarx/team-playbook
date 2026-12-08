export function completedCount(checkedStepIds = []) {
  return checkedStepIds.length
}

export function progressPercent(completed, total) {
  if (!total) {
    return 0
  }

  return Math.round((completed / total) * 100)
}

export function isSopComplete(completed, total) {
  return total > 0 && completed >= total
}
