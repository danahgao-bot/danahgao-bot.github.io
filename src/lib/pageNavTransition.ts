import { pathIndex } from './pageOrder'

let clearTimer: ReturnType<typeof setTimeout> | undefined

/** Sets direction for View Transition CSS; clears after animation window. */
export function primePageNavTransition(fromPathname: string, toPathname: string) {
  const from = pathIndex(fromPathname)
  const to = pathIndex(toPathname)
  document.documentElement.dataset.pageNav =
    to > from ? 'forward' : to < from ? 'back' : 'forward'
  if (clearTimer) clearTimeout(clearTimer)
  clearTimer = setTimeout(() => {
    document.documentElement.removeAttribute('data-page-nav')
    clearTimer = undefined
  }, 900)
}
