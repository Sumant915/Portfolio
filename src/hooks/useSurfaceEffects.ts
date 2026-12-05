import { useEffect } from 'react'
import { fineMotionQuery } from './useActiveSection'

export function useSurfaceEffects() {
  useEffect(() => {
    const main = document.querySelector('main')
    if (!main) return

    const query = window.matchMedia(fineMotionQuery)
    let frame = 0
    let pending: PointerEvent | null = null
    let surface: HTMLElement | null = null
    let magnet: HTMLElement | null = null

    function clear() {
      cancelAnimationFrame(frame)
      frame = 0
      pending = null
      surface?.removeAttribute('data-lit')
      magnet?.style.removeProperty('--magnet-x')
      magnet?.style.removeProperty('--magnet-y')
      surface = null
      magnet = null
    }

    function paint() {
      frame = 0
      const event = pending
      pending = null
      if (!event || !(event.target instanceof Element)) return

      const target = event.target
      const nextSurface = target.closest<HTMLElement>('[data-spotlight]:not([data-playing="false"])')
      const nextMagnet = target.closest<HTMLElement>('[data-magnetic]:not([aria-disabled="true"]):not(:disabled)')
      const surfaceBounds = nextSurface?.getBoundingClientRect()
      const magnetBounds = nextMagnet?.getBoundingClientRect()

      if (surface !== nextSurface) surface?.removeAttribute('data-lit')
      if (magnet !== nextMagnet) {
        magnet?.style.removeProperty('--magnet-x')
        magnet?.style.removeProperty('--magnet-y')
      }
      surface = nextSurface
      magnet = nextMagnet

      if (surface && surfaceBounds) {
        surface.style.setProperty('--spot-x', `${event.clientX - surfaceBounds.left}px`)
        surface.style.setProperty('--spot-y', `${event.clientY - surfaceBounds.top}px`)
        surface.setAttribute('data-lit', '')
      }
      if (magnet && magnetBounds) {
        const x = (event.clientX - magnetBounds.left) / magnetBounds.width - 0.5
        const y = (event.clientY - magnetBounds.top) / magnetBounds.height - 0.5
        magnet.style.setProperty('--magnet-x', `${Math.max(-3, Math.min(3, x * 6))}px`)
        magnet.style.setProperty('--magnet-y', `${Math.max(-2, Math.min(2, y * 4))}px`)
      }
    }

    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      pending = event
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function sync() {
      clear()
      main?.removeEventListener('pointermove', move)
      if (query.matches) main?.addEventListener('pointermove', move, { passive: true })
    }

    query.addEventListener('change', sync)
    main.addEventListener('pointerleave', clear)
    main.addEventListener('pointercancel', clear)
    window.addEventListener('blur', clear)
    sync()

    const headings = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.setAttribute('data-heading-visible', '')
        headings?.unobserve(target)
      }
    }, { threshold: 0.12 })
    main.querySelectorAll('.feature-heading, .about-heading, #contact .section-title').forEach((heading) => headings?.observe(heading))

    return () => {
      clear()
      headings?.disconnect()
      query.removeEventListener('change', sync)
      main.removeEventListener('pointermove', move)
      main.removeEventListener('pointerleave', clear)
      main.removeEventListener('pointercancel', clear)
      window.removeEventListener('blur', clear)
    }
  }, [])
}
