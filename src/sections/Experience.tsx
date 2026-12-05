import {
  Boxes, BrainCircuit, CalendarDays, ChartNoAxesCombined, ChevronDown, Code,
  Database, GitFork, Info, Network, UsersRound,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Section } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import {
  coeExperience, experienceCompetencies, freightSprints, technicalContributions, type SprintStatus,
} from '../data/experience'
import { profile } from '../data/profile'

const sprintStatusLabels: Record<SprintStatus, string> = {
  completed: 'Completed',
  upcoming: 'Upcoming',
  planned: 'Planned',
}

const competencyIcons = {
  ml: BrainCircuit,
  data: Database,
  forecasting: ChartNoAxesCombined,
  software: Code,
  collaboration: UsersRound,
}

function ExperienceOverview() {
  const { organization, team } = profile.affiliation
  const { role, start, status, project } = coeExperience

  return (
    <Card className="experience-overview" data-experience-reveal>
      <div className="experience-program">
        <div className="experience-program-meta">
          <Boxes className="tile-icon tile-icon-violet" aria-hidden="true" />
          <span className="experience-status experience-status-ongoing">{status}</span>
        </div>
        <h3>{organization}</h3>
        <p className="experience-team">{team} · {role}</p>
        <p className="experience-date">
          <CalendarDays size={17} aria-hidden="true" />
          <span><time dateTime={start.dateTime}>{start.label}</time> – Present</span>
        </p>
        <p className="experience-program-description">
          Through this educational and industry mentorship program, I work with {team} on FreightIQ.
          My contributions focus on training and evaluating freight forecasting models, calibrating prediction intervals, and connecting the data warehouse to the modeling workflow.
        </p>
      </div>
      <div className="experience-project">
        <p className="experience-label">Team project</p>
        <h4>{project.name}</h4>
        <p className="experience-project-title">{project.title}</p>
        <p>{project.overview}</p>
        <ul className="experience-tech" role="list" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology} className="interest-chip">{technology}</li>)}
        </ul>
        <Button href={project.repository} className="experience-repository">
          <GitFork size={17} aria-hidden="true" />
          FreightIQ repository
        </Button>
      </div>
    </Card>
  )
}

function TechnicalHighlights() {
  const { project, teamSize } = coeExperience
  const highlights = [
    { label: 'Engineering team', value: `${teamSize} members` },
    { label: 'Forecast horizons', value: project.horizons },
    { label: 'Forecast quantiles', value: project.quantiles },
    { label: 'Historical coverage', value: project.coverage },
  ]

  return (
    <div className="experience-highlights">
      <dl className="experience-metrics" aria-label="FreightIQ technical highlights">
        {highlights.map(({ label, value }) => (
          <div className="experience-metric" key={label} data-experience-reveal>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="experience-data-note">
        <Info size={18} aria-hidden="true" />
        <span>{project.dataNote}</span>
      </p>
    </div>
  )
}

function SprintTimeline() {
  return (
    <section className="experience-timeline" aria-labelledby="freight-sprints-title" data-experience-reveal>
      <h3 id="freight-sprints-title">FreightIQ sprint timeline</h3>
      <ol className="experience-sprints" role="list">
        {freightSprints.map(({ id, title, status, items, note }, index) => (
          <li key={id} className="experience-sprint" data-status={status}>
            <details open={id === 'forecasting'}>
              <summary>
                <span className="experience-sprint-label">Sprint {index + 1}</span>
                <span className="experience-sprint-title">{title}</span>
                <span className={`experience-status experience-status-${status}`}>{sprintStatusLabels[status]}</span>
                <ChevronDown className="experience-sprint-chevron" size={19} aria-hidden="true" />
              </summary>
              <div className="experience-sprint-body">
                <p className="experience-label">{status === 'completed' ? 'Team deliverables' : 'Planned capabilities'}</p>
                <ul>
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {note && <p className="experience-sprint-note">{note}</p>}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Contributions() {
  return (
    <section className="experience-contributions" aria-labelledby="freight-contributions-title">
      <Card data-experience-reveal>
        <Network className="tile-icon" aria-hidden="true" />
        <h3 id="freight-contributions-title">My Technical Contributions</h3>
        <dl>
          {technicalContributions.map(({ title, detail }) => (
            <div className="experience-contribution" key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  )
}

function Competencies() {
  return (
    <section className="experience-competencies" aria-labelledby="engineering-competencies-title">
      <h3 id="engineering-competencies-title">Engineering competencies</h3>
      <div className="experience-competency-grid">
        {experienceCompetencies.map(({ id, title, skills }) => {
          const Icon = competencyIcons[id]

          return (
            <Card className="experience-competency" key={id} data-experience-reveal>
              <Icon className="tile-icon" aria-hidden="true" />
              <h4>{title}</h4>
              <ul>
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

export function Experience() {
  const content = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cards = content.current?.querySelectorAll('[data-experience-reveal]')
    if (!cards || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return

        target.setAttribute('data-experience-visible', '')
        observer.unobserve(target)
      })
    }, { rootMargin: '0px 0px -5% 0px' })

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <Section
      id="experience"
      title="Learning by building."
      variant="feature"
      kicker="Experience"
      subtitle="Turning technical knowledge into real-world solutions."
    >
      <div className="experience-content" ref={content}>
        <ExperienceOverview />
        <TechnicalHighlights />
        <div className="experience-body">
          <SprintTimeline />
          <Contributions />
        </div>
        <Competencies />
      </div>
    </Section>
  )
}
