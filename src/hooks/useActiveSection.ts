import { useEffect, useState, type RefObject } from 'react'
import { navigation, type SectionId } from '../data/navigation'

export const fineMotionQuery = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

interface ScrollElements {
  header: RefObject<HTMLElement | null>
  progress: RefObject<HTMLDivElement | null>
  backToTop: RefObject<HTMLAnchorElement | null>
}

export function useActiveSection({ header, progress, backToTop }: ScrollElements) {
  const [active, setActive] = useState<SectionId>('home')

  useEffect(() => {
    const sections = navigation.flatMap(({ id }) => {
      const element = document.getElementById(id)
      return element ? [{ id, element, top: 0 }] : []
    })
    const root = document.documentElement
    const atmosphere = document.querySelector<HTMLElement>('.hero-atmosphere')
    const fineMotion = window.matchMedia(fineMotionQuery)
    let frame = 0
    let needsMeasure = true
    let offset = 0
    let maxScroll = 0
    let lastActive: SectionId = 'home'
    let lastProgress = -1
    let lastParallax = -1

    function update() {
      frame = 0
      const scrollY = Math.max(0, window.scrollY)
      if (needsMeasure) {
        offset = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 2
        maxScroll = Math.max(0, root.scrollHeight - root.clientHeight)
        sections.forEach((section) => { section.top = section.element.getBoundingClientRect().top + scrollY })
        needsMeasure = false
      }

      const activationLine = scrollY + offset
      const visible = sections.findLast(({ top }) => top <= activationLine)
      const atBottom = maxScroll > 2 && scrollY >= maxScroll - 2
      const anchored = atBottom ? sections.find(({ id, top }) => location.hash === `#${id}` && top >= activationLine - 2) : undefined
      const current = atBottom ? anchored?.id ?? 'contact' : visible?.id ?? 'home'

      if (current !== lastActive) {
        lastActive = current
        setActive(current)
      }

      const fraction = maxScroll ? Math.min(1, scrollY / maxScroll) : 0
      if (fraction !== lastProgress && progress.current) {
        progress.current.style.transform = `scaleX(${fraction})`
        lastProgress = fraction
      }
      const raised = scrollY > 8
      if (header.current?.hasAttribute('data-scrolled') !== raised) header.current?.toggleAttribute('data-scrolled', raised)

      const showTop = scrollY > Math.min(window.innerHeight * 0.8, 580)
      if (backToTop.current && backToTop.current.inert === showTop) {
        if (!showTop && document.activeElement === backToTop.current) {
          sections[0]?.element.focus({ preventScroll: true })
        }
        backToTop.current.inert = !showTop
        backToTop.current.toggleAttribute('data-visible', showTop)
      }

      const parallax = fineMotion.matches ? Math.min(24, scrollY * 0.05) : 0
      if (parallax !== lastParallax) {
        atmosphere?.style.setProperty('--hero-drift', `${parallax}px`)
        lastParallax = parallax
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function measure() {
      needsMeasure = true
      schedule()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    sections.forEach(({ element }) => observer.observe(element))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    window.addEventListener('hashchange', schedule)
    fineMotion.addEventListener('change', schedule)

    // A fragment can be resolved before React mounts its target.
    const initialFrame = requestAnimationFrame(() => {
      const id = location.hash.slice(1)
      if (id && scrollY === 0) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
      measure()
    })

    return () => {
      cancelAnimationFrame(initialFrame)
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      window.removeEventListener('hashchange', schedule)
      fineMotion.removeEventListener('change', schedule)
    }
  }, [header, progress, backToTop])

  return active
}
