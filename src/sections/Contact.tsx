import { Code, Download, FileText, GitFork, Link2, Mail, MapPin } from 'lucide-react'
import { ContactForm } from '../components/contact/ContactForm'
import { Section } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { profile } from '../data/profile'

const icons = { GitHub: GitFork, LinkedIn: Link2, LeetCode: Code }

export function Contact() {
  const linkedin = profile.socials.find(({ label }) => label === 'LinkedIn')

  return (
    <Section
      id="contact"
      variant="feature"
      kicker="Contact"
      title="Get in touch."
      subtitle="Open to AI/ML internships, engineering opportunities, and meaningful collaborations."
    >
      <div className="contact-grid">
        <Card className="contact-card contact-details" aria-labelledby="contact-details-title">
          <h3 id="contact-details-title">Get in touch</h3>
          <address>
            <span><MapPin aria-hidden="true" size={18} /> {profile.location}</span>
            {profile.email && <a href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={18} /> {profile.email}</a>}
          </address>
          <ul className="contact-actions" role="list" aria-label="Professional profiles">
            {profile.socials.map(({ label, href }) => {
              const Icon = icons[label]
              return <li key={label}><Button href={href}><Icon aria-hidden="true" size={17} />{label}</Button></li>
            })}
          </ul>
          <div className="contact-resume">
            <h4 id="contact-resume" tabIndex={-1}>Resume</h4>
            {profile.resumeUrl ? (
              <div className="contact-actions">
                <Button href={profile.resumeUrl}><FileText aria-hidden="true" size={16} /> View resume</Button>
                <Button href={profile.resumeUrl} download={profile.resumeFilename}><Download aria-hidden="true" size={17} /> Download resume</Button>
              </div>
            ) : (
              <p>The resume PDF is shared on request. <a href="#contact-message-title">Get in touch to request a copy.</a></p>
            )}
          </div>
        </Card>
        <Card className="contact-card contact-message" aria-labelledby="contact-message-title">
          <h3 id="contact-message-title" tabIndex={-1}>{profile.email ? 'Write a message' : 'Message on LinkedIn'}</h3>
          {profile.email ? (
            <>
              <p>The form prepares a draft for your email app. You send it from there.</p>
              <ContactForm email={profile.email} />
            </>
          ) : (
            <>
              <p>LinkedIn is the contact channel for recruiting and collaboration inquiries.</p>
              {linkedin && <Button href={linkedin.href} className="button-primary">Open LinkedIn profile</Button>}
            </>
          )}
        </Card>
      </div>
    </Section>
  )
}
