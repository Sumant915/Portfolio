import { ArrowDown, ArrowDownToLine, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import artwork from '../assets/data-transformations.svg?raw'
import { Container } from '../components/layout/Container'
import { Button } from '../components/ui/Button'
import { profile } from '../data/profile'

const motionPreference = '(prefers-reduced-motion: reduce)'

function subscribeToMotionPreference(callback: () => void) {
  const query = window.matchMedia(motionPreference)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function prefersReducedMotion() {
  return window.matchMedia(motionPreference).matches
}

export function Home() {
  const [firstName, ...surname] = profile.name.split(' ')
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const [documentHidden, setDocumentHidden] = useState(() => document.hidden)
  const section = useRef<HTMLElement>(null)
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => true)
  const playing = !paused && !reducedMotion && inView && !documentHidden

  useEffect(() => {
    if (!section.current || reducedMotion || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    function updateVisibility() {
      setDocumentHidden(document.hidden)
    }
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  return (
    <section id="home" aria-labelledby="home-title" className="home" tabIndex={-1} ref={section}>
      <Container className="hero-editorial">
        <div className="home-content">
          <p className="hero-role">{profile.role}</p>
          <h1 id="home-title" aria-label={profile.name}>{firstName}<span>{surname.join(' ')}.</span></h1>
          <p className="home-description">
            I study AI and machine learning at {profile.education.institution}. I build projects in forecasting, prediction and textbook-grounded retrieval.
          </p>
          <div className="hero-actions">
            <Button href="#projects" className="button-primary">Explore my work <ArrowDown aria-hidden="true" size={16} /></Button>
            {profile.resumeUrl && (
              <Button href={profile.resumeUrl} download={profile.resumeFilename}>
                <ArrowDownToLine aria-hidden="true" size={17} /> Download resume
              </Button>
            )}
            <Button href="#contact-resume" className="hero-resume">{profile.resumeUrl ? 'View resume' : 'Request resume'}</Button>
          </div>
          <ul className="hero-socials" aria-label="Professional profiles">
            {profile.socials.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
          </ul>
        </div>
        <figure className="hero-art" data-playing={playing}>
          <div
            className="hero-artwork"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: artwork }}
          />
          <figcaption>Data transformations · illustrative study</figcaption>
        </figure>
        {!reducedMotion && (
          <Button className="hero-motion-control" onClick={() => setPaused((current) => !current)}>
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            {paused ? 'Play artwork' : 'Pause artwork'}
          </Button>
        )}
      </Container>
    </section>
  )
}