import { BookOpen, Braces, Compass, GraduationCap, Layers, UserRound, Workflow, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { Container } from '../components/layout/Container'
import { Card } from '../components/ui/Card'
import { academicMilestones, buildingInterests, careerInterests, engineeringPrinciples } from '../data/about'
import { profile } from '../data/profile'
import { resumeEducation } from '../data/resume'
import { exploringAreas } from '../data/skills'
import { cn } from '../utils/cn'

interface AboutCardProps {
  title: string
  icon: LucideIcon
  className?: string
  children: ReactNode
}

function AboutCard({ title, icon: Icon, className, children }: AboutCardProps) {
  return (
    <Card
      className={cn('about-card', className)}
      data-about-reveal
    >
      <div className="about-card-heading">
        <Icon className="tile-icon" aria-hidden="true" />
        <h3>{title}</h3>
      </div>
      {children}
    </Card>
  )
}

function AcademicJourney() {
  return (
    <section className="academic-journey" aria-labelledby="academic-journey-title" data-about-reveal>
      <div className="about-card-heading">
        <BookOpen className="tile-icon tile-icon-violet" aria-hidden="true" />
        <h3 id="academic-journey-title">Academic journey</h3>
      </div>
      <ol className="academic-timeline" role="list">
        {academicMilestones.map(({ id, label, title, detail }) => (
          <li key={id} className={`academic-step academic-step-${id}`}>
            <p className="academic-label">{label}</p>
            <h4>{title}</h4>
            <p className="academic-detail">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function About() {
  const section = useRef<HTMLElement>(null)
  const { education, careerObjective } = profile

  useEffect(() => {
    const targets = section.current?.querySelectorAll<HTMLElement>('[data-about-reveal]')
    if (!targets || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return

        target.setAttribute('data-about-visible', '')
        observer.unobserve(target)
      })
    }, { rootMargin: '0px 0px -6% 0px' })

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="content-section about-section" aria-labelledby="about-title" tabIndex={-1} ref={section}>
      <Container>
        <header className="about-heading">
          <p className="about-kicker">About me</p>
          <h2 id="about-title">How I got here.</h2>
          <p>My education, engineering interests, and the systems I’m learning to build.</p>
        </header>

        <div className="about-grid">
          <AboutCard title="Who I Am" icon={UserRound} className="about-intro">
            <p>
              I'm {profile.name}, a computer science undergraduate specializing in AI and machine learning.
              I enjoy following a problem from the data that describes it to the software that makes a solution useful.
            </p>
            <p>
              Forecasting and retrieval-based applications draw me to different parts of that process.
              Both make me ask where the data comes from, how to measure results, and what happens when the system meets real inputs.
            </p>
          </AboutCard>

          <AboutCard title="Education" icon={GraduationCap} className="about-education">
            <p className="about-institution">{education.institution}</p>
            <p>{education.degree}</p>
            <p>{education.specialization}</p>
            <p>{resumeEducation.university} · CGPA {resumeEducation.cgpa} <small>(resume-reported)</small></p>
            <div className="about-graduation">
              <span>Expected graduation</span>
              <strong>{education.graduationYear}</strong>
            </div>
          </AboutCard>

          <AboutCard title="Career Focus" icon={Compass} className="about-career">
            <p className="about-career-goal">My goal is to work as a {careerObjective}.</p>
            <ul className="about-list">
              {careerInterests.map((interest) => <li key={interest}>{interest}</li>)}
            </ul>
          </AboutCard>

          <AboutCard title="What I Build" icon={Braces} className="about-building">
            <p>These are the kinds of systems I enjoy working on.</p>
            <ul className="about-list">
              {buildingInterests.map((interest) => <li key={interest}>{interest}</li>)}
            </ul>
            <a className="about-project-link" href="#projects">See featured projects</a>
          </AboutCard>

          <AboutCard title="Engineering Mindset" icon={Workflow} className="about-mindset">
            <ol className="about-method">
              {engineeringPrinciples.map((principle) => <li key={principle}>{principle}</li>)}
            </ol>
          </AboutCard>

          <AboutCard title="Currently Exploring" icon={Layers} className="about-exploring">
            <ul className="about-tags" role="list">
              {exploringAreas.map(({ label, expanded }) => (
                <li key={label} className="interest-chip">
                  {expanded ? <abbr title={expanded}>{label}</abbr> : label}
                </li>
              ))}
            </ul>
          </AboutCard>
        </div>

        <AcademicJourney />
      </Container>
    </section>
  )
}
