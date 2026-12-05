import { ChevronUp, FileText, Menu, X } from 'lucide-react'
import { AssistantLauncher } from '../assistant/AssistantLauncher'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { navigation, type SectionId } from '../../data/navigation'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Button } from '../ui/Button'
import { Container } from './Container'

interface NavLinksProps {
  active: SectionId
  onFollow?: () => void
}

function NavLinks({ active, onFollow }: NavLinksProps) {
  return (
    <ul className="nav-links">
      {navigation.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} aria-current={id === active ? 'location' : undefined} onClick={onFollow}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

function DesktopNavigation({ active }: { active: SectionId }) {
  const nav = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const element = nav.current
    if (!element) return

    function positionIndicator() {
      const current = element?.querySelector<HTMLElement>('[aria-current="location"]')
      if (!element || !current) return

      const bounds = current.getBoundingClientRect()
      element.style.setProperty('--nav-start', `${bounds.left - element.getBoundingClientRect().left}px`)
      element.style.setProperty('--nav-width', `${bounds.width}px`)
    }

    positionIndicator()
    const observer = new ResizeObserver(positionIndicator)
    observer.observe(element)
    return () => observer.disconnect()
  }, [active])

  return (
    <nav ref={nav} aria-label="Primary" className="desktop-nav">
      <NavLinks active={active} />
      <span className="nav-indicator" aria-hidden="true" />
    </nav>
  )
}

function ResumeButton({ onFollow }: { onFollow?: () => void }) {
  return (
    <div className="resume-control">
      <Button href="#contact-resume" onClick={onFollow}><FileText aria-hidden="true" size={16} /> {profile.resumeUrl ? 'Resume' : 'Request resume'}</Button>
    </div>
  )
}

export function Header() {
  const header = useRef<HTMLElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const backToTop = useRef<HTMLAnchorElement>(null)
  const active = useActiveSection({ header, progress, backToTop })
  const [menuOpen, setMenuOpen] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')

    function resetMobileMenu(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false)
    }

    desktop.addEventListener('change', resetMobileMenu)
    return () => desktop.removeEventListener('change', resetMobileMenu)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return

      setMenuOpen(false)
      menuToggle.current?.focus()
    }

    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('pointerdown', closeOnOutsidePress, { passive: true })
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('pointerdown', closeOnOutsidePress)
    }
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <header className="site-header" ref={header}>
        <Container className="header-inner">
          <a className="wordmark" href="#home" aria-label={`${profile.name} home`} onClick={closeMenu}>
            <span className="monogram" aria-hidden="true">{profile.initials}<span>.</span></span>
            <span>{profile.name}</span>
          </a>
          <DesktopNavigation active={active} />
          <div className="desktop-resume"><ResumeButton /></div>
          <AssistantLauncher onOpen={closeMenu} />
          <Button ref={menuToggle} className="menu-toggle" aria-controls="mobile-navigation" aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </Button>
        </Container>
        <div id="mobile-navigation" className="mobile-shell" data-open={menuOpen} inert={!menuOpen}>
          <div className="mobile-panel">
            <Container>
              <nav aria-label="Mobile primary"><NavLinks active={active} onFollow={closeMenu} /></nav>
              <ResumeButton onFollow={closeMenu} />
            </Container>
          </div>
        </div>
        <div className="page-progress" aria-hidden="true"><div ref={progress} /></div>
      </header>
      <a ref={backToTop} className="button floating-top" href="#home" inert aria-label="Back to top">
        <ChevronUp size={23} aria-hidden="true" />
      </a>
    </>
  )
}
