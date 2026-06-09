import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

/**
 * Lenis-powered smooth scrolling for the public site.
 *
 * Owns the single Lenis instance + its rAF loop and tears both down on unmount
 * (so navigating into /admin, which has no Lenis, leaves nothing running).
 * Also resets scroll to top on route change — replacing the plain ScrollToTop
 * for public routes so the jump is handled by Lenis, not a fighting window API.
 */
export function SmoothScroll() {
  const { pathname } = useLocation()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      // Respect users who prefer reduced motion — instant, no easing.
      lerp: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 1
        : 0.1,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Jump to top instantly on navigation.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}
