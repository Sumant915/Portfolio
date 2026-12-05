import { navigation } from '../../data/navigation'
import { profile } from '../../data/profile'
import { Container } from './Container'

const copyrightYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <div className="footer-brand">
          <a className="wordmark" href="#home" aria-label={`${profile.name} home`}>
            <span className="monogram" aria-hidden="true">{profile.initials}<span>.</span></span>
            <span>{profile.name}</span>
          </a>
          <p>{profile.role} · {profile.location}</p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="footer-links" role="list">
            {navigation.filter(({ id }) => id !== 'home').map(({ id, label }) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <ul className="footer-links" role="list" aria-label="Professional profiles">
            {profile.socials.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
          </ul>
          {profile.email && <a className="footer-email" href={`mailto:${profile.email}`}>{profile.email}</a>}
        </div>
        <p className="footer-copyright">© {copyrightYear} {profile.name}</p>
      </Container>
    </footer>
  )
}
