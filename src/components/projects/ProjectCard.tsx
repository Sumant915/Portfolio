import { BookOpen, GitFork, Ship, Target } from 'lucide-react'
import type { Project } from '../../data/projects'
import { cn } from '../../utils/cn'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { ProjectArtwork } from './ProjectArtwork'

const projectIcons = {
  'freight-iq': Ship,
  'renewal-iq': Target,
  'studymate-ai': BookOpen,
}

const chapterNumbers = { 'freight-iq': '01', 'renewal-iq': '02', 'studymate-ai': '03' } as const

interface ProjectCardProps {
  project: Project
  onOpen: (button: HTMLButtonElement, project: Project, technology?: string) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const Icon = projectIcons[project.id]
  const titleId = `${project.id}-title`

  return (
    <li className={cn('project-tile', project.featured && 'project-tile-featured')} data-project={project.id}>
      <Card className="project-showcase-card" aria-labelledby={titleId} data-project-reveal>
        <ProjectArtwork id={project.id} />
        <div className="project-card-content">
          <header>
            <div className="project-card-meta">
              <span className="project-chapter-no" aria-label={`Chapter ${chapterNumbers[project.id]}`}>{chapterNumbers[project.id]}</span>
              <Icon className="tile-icon" aria-hidden="true" />
              <span>{project.domain} · {project.category}</span>
            </div>
            <h3 id={titleId}>{project.name}</h3>
            <p className="project-card-title">{project.title}</p>
            <span className="project-status">{project.status}</span>
            {project.affiliation && <p className="project-affiliation">{project.affiliation}</p>}
          </header>
          <p>{project.problem}</p>
          <p>{project.summary}</p>
          <ul className="project-list project-card-features">
            {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
          <ul className="project-tags" role="list" aria-label="Technology stack">
            {project.technologies.map((technology) => (
              <li key={technology}>
                <button
                  type="button"
                  className="interest-chip project-tech-button"
                  aria-haspopup="dialog"
                  aria-label={`View ${technology} in the ${project.name} case study`}
                  onClick={(event) => onOpen(event.currentTarget, project, technology)}
                >
                  {technology}
                </button>
              </li>
            ))}
          </ul>
          {project.dataNote && <p className="project-data-note">{project.dataNote}</p>}
          <div className="project-card-actions">
            <Button
              className="project-open-case"
              data-magnetic
              aria-haspopup="dialog"
              aria-label={`Read ${project.name} case study`}
              onClick={(event) => onOpen(event.currentTarget, project)}
            >
              Case study
            </Button>
            <Button href={project.repository} aria-label={`GitHub repository for ${project.name}`}>
              <GitFork size={17} aria-hidden="true" />
              GitHub
            </Button>
          </div>
        </div>
      </Card>
    </li>
  )
}
