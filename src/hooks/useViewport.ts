import { useEffect, useState } from 'react'

/**
 * Tailwind's default breakpoints (px). Kept in sync with the CSS so JS-driven
 * decisions match what the `sm:`/`md:`/`lg:`… utilities do.
 */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  '3xl': 1920,
} as const

export type Breakpoint = 'xs' | keyof typeof BREAKPOINTS
export type Orientation = 'portrait' | 'landscape'

export interface Viewport {
  width: number
  height: number
  breakpoint: Breakpoint
  orientation: Orientation
  /** < 768px — phones */
  isMobile: boolean
  /** 768px–1023px — tablets */
  isTablet: boolean
  /** ≥ 1024px */
  isDesktop: boolean
  /** ≥ 1920px — 4K / ultra-wide */
  isUltraWide: boolean
  /** Short viewports (e.g. phones in landscape) where vertical space is tight. */
  isShort: boolean
}

function resolveBreakpoint(width: number): Breakpoint {
  if (width >= BREAKPOINTS['3xl']) return '3xl'
  if (width >= BREAKPOINTS['2xl']) return '2xl'
  if (width >= BREAKPOINTS.xl) return 'xl'
  if (width >= BREAKPOINTS.lg) return 'lg'
  if (width >= BREAKPOINTS.md) return 'md'
  if (width >= BREAKPOINTS.sm) return 'sm'
  return 'xs'
}

function readViewport(): Viewport {
  // SSR / pre-hydration fallback — assume a desktop so first paint isn't mobile.
  if (typeof window === 'undefined') {
    return {
      width: 1280,
      height: 800,
      breakpoint: 'xl',
      orientation: 'landscape',
      isMobile: false,
      isTablet: false,
      isDesktop: true,
      isUltraWide: false,
      isShort: false,
    }
  }

  // visualViewport reflects the *actual* visible area (excludes mobile browser
  // chrome / on-screen keyboard) when available; fall back to innerWidth/Height.
  const vv = window.visualViewport
  const width = Math.round(vv?.width ?? window.innerWidth)
  const height = Math.round(vv?.height ?? window.innerHeight)

  return {
    width,
    height,
    breakpoint: resolveBreakpoint(width),
    orientation: height >= width ? 'portrait' : 'landscape',
    isMobile: width < BREAKPOINTS.md,
    isTablet: width >= BREAKPOINTS.md && width < BREAKPOINTS.lg,
    isDesktop: width >= BREAKPOINTS.lg,
    isUltraWide: width >= BREAKPOINTS['3xl'],
    isShort: height < 640,
  }
}

/**
 * Live viewport metrics, throttled to one update per animation frame so rapid
 * resize / orientation / browser-chrome events don't thrash React.
 *
 * @example
 * const { isMobile, breakpoint, height } = useViewport()
 */
export function useViewport(): Viewport {
  const [viewport, setViewport] = useState<Viewport>(readViewport)

  useEffect(() => {
    let frame = 0

    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const next = readViewport()
        // Only re-render when something we care about actually changed.
        setViewport((prev) =>
          prev.width === next.width && prev.height === next.height
            ? prev
            : next,
        )
      })
    }

    update() // sync once after mount (covers hydration mismatch)
    window.addEventListener('resize', update)
    window.addEventListener('orientationchange', update)
    window.visualViewport?.addEventListener('resize', update)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', update)
      window.removeEventListener('orientationchange', update)
      window.visualViewport?.removeEventListener('resize', update)
    }
  }, [])

  return viewport
}
