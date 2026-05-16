import { useCallback, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { primePageNavTransition } from '../lib/pageNavTransition'
import { nextPagePath, prevPagePath } from '../lib/pageOrder'

const COOLDOWN_MS = 750
const WHEEL_DELTA = 24
const SWIPE_MIN_PX = 64
const EDGE_PX = 10
const SHORT_PAGE_SLOP = 24

function scrollMetrics() {
  const el = document.documentElement
  const body = document.body
  const scrollTop = el.scrollTop || body.scrollTop
  const clientHeight = el.clientHeight
  const scrollHeight = Math.max(el.scrollHeight, body.scrollHeight)
  return { scrollTop, clientHeight, scrollHeight }
}

/**
 * Keeps NavLink navigation unchanged; adds:
 * - Wheel: at bottom of document + scroll down → next page; at top + scroll up → prev.
 * - Short pages (no internal scroll): wheel down/up moves next/prev.
 * - Touch: dominant horizontal swipe (left → next, right → prev).
 */
export function useSequentialPageNavigation() {
  const location = useLocation()
  const navigate = useNavigate()
  const lastNavAt = useRef(0)

  const tryNavigate = useCallback(
    (direction: 1 | -1) => {
      const now = Date.now()
      if (now - lastNavAt.current < COOLDOWN_MS) return
      const next =
        direction === 1 ? nextPagePath(location.pathname) : prevPagePath(location.pathname)
      if (!next) return
      lastNavAt.current = now
      primePageNavTransition(location.pathname, next)
      navigate(next, { viewTransition: true })
    },
    [location.pathname, navigate],
  )

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const { scrollTop, clientHeight, scrollHeight } = scrollMetrics()
      const dy = e.deltaY
      if (Math.abs(dy) < WHEEL_DELTA) return

      const atTop = scrollTop <= EDGE_PX
      const atBottom = scrollTop + clientHeight >= scrollHeight - EDGE_PX
      const shortPage = scrollHeight <= clientHeight + SHORT_PAGE_SLOP

      if (shortPage) {
        if (dy > 0) {
          if (!nextPagePath(location.pathname)) return
          e.preventDefault()
          tryNavigate(1)
        } else {
          if (!prevPagePath(location.pathname)) return
          e.preventDefault()
          tryNavigate(-1)
        }
        return
      }

      if (dy > 0 && atBottom) {
        if (!nextPagePath(location.pathname)) return
        e.preventDefault()
        tryNavigate(1)
      } else if (dy < 0 && atTop) {
        if (!prevPagePath(location.pathname)) return
        e.preventDefault()
        tryNavigate(-1)
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [location.pathname, tryNavigate])

  useEffect(() => {
    let startX = 0
    let startY = 0
    let startT = 0

    const onStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
      startT = Date.now()
    }

    const onEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0]
      if (!t) return
      const dx = t.clientX - startX
      const dy = t.clientY - startY
      if (Date.now() - startT > 700) return
      if (Math.abs(dx) < Math.abs(dy)) return
      if (Math.abs(dx) < SWIPE_MIN_PX) return
      if (dx < 0) tryNavigate(1)
      else tryNavigate(-1)
    }

    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchend', onEnd)
    }
  }, [location.pathname, tryNavigate])
}
