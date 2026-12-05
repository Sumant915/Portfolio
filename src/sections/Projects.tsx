import { useEffect, useRef, useState } from 'react'
import { Section } from '../components/layout/Section'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectCaseStudy } from '../components/projects/ProjectCaseStudy'
import { Button } from '../components/ui/Button'
import { projectCategories, projects, type Project, type ProjectCategory } from '../data/projects'

const filters = ['All Projects', ...projectCategories] as const
type ProjectFilter = 'All Projects' | ProjectCategory

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All Projects')
  const [activeCase, setActiveCase] = useState<{ project: Project; technology?: string } | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const visibleProjects = filter === 'All Projects' ? projects : projects.filter((project) => project.category === filter)

  useEffect(() => {
    const cards = grid.current?.querySelectorAll('[data-project-reveal]:not([data-project-visible])')
    if (!cards || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return

        target.setAttribute('data-project-visible', '')
        observer.unobserve(target)
      })
    }, { threshold: 0.05 })

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [filter])

  function openCaseStudy(button: HTMLButtonElement, project: Project, technology?: string) {
    trigger.current = button
    setActiveCase({ project, technology })
  }

  function closeCaseStudy() {
    setActiveCase(null)
    trigger.current?.focus({ preventScroll: true })
    trigger.current = null
  }

  return (
    <Section
      id="projects"
      variant="feature"
      kicker="Selected work"
      title="Selected work."
      subtitle="Three engineering case studies in freight forecasting, renewal prediction, and textbook-grounded AI."
    >
      <div className="project-toolbar">
        <div className="project-filters" role="group" aria-label="Filter featured projects">
          {filters.map((option) => (
            <Button key={option} aria-pressed={filter === option} aria-controls="featured-project-list" onClick={() => setFilter(option)}>
              {option}
            </Button>
          ))}
        </div>
        <p className="project-result-count" role="status">
          {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
        </p>
      </div>
      <ul className="project-showcase-grid" id="featured-project-list" ref={grid} role="list">
        {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onOpen={openCaseStudy} />)}
      </ul>
      {activeCase && <ProjectCaseStudy {...activeCase} onClose={closeCaseStudy} />}
    </Section>
  )
}
