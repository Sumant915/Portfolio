import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import type { Project } from '../../data/projects'
import { Button } from '../ui/Button'
import { ArchitectureDiagram } from './ArchitectureDiagram'

interface ProjectCaseStudyProps {
  project: Project
  technology?: string
  onClose: () => void
}

export function ProjectCaseStudy({ project, technology, onClose }: ProjectCaseStudyProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const stackHeading = useRef<HTMLHeadingElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const titleId = useId()
  const architectureId = useId()
  const selectedId = useId()
  const study = project.caseStudy

  useEffect(() => {
    const element = dialog.current
    if (!element || element.open) return

    element.showModal()
    if (technology && stackHeading.current) {
      stackHeading.current.focus({ preventScroll: true })
      stackHeading.current.scrollIntoView({ behavior: 'instant', block: 'start' })
    } else {
      heading.current?.focus({ preventScroll: true })
    }
  }, [technology])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  function close() {
    const element = dialog.current
    if (!element?.open || element.hasAttribute('data-closing')) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.close()
      return
    }

    element.setAttribute('data-closing', '')
    closeTimer.current = setTimeout(() => element.close(), 150)
  }

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => {
        if (!event.cancelable) return

        event.preventDefault()
        close()
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return

        event.preventDefault()
        close()
      }}
    >
      <header className="project-dialog-header">
        <div>
          <p className="project-kicker">Case study</p>
          <h2 id={titleId} tabIndex={-1} ref={heading}>{project.name}</h2>
        </div>
        <Button className="project-dialog-close" onClick={close} aria-label="Close case study">
          <X size={19} aria-hidden="true" />
        </Button>
      </header>
      <div className="project-dialog-content">
        <p className="project-dialog-title">{project.title}</p>
        <div className="project-study-grid">
          <section><h3>Problem</h3><p>{project.problem}</p></section>
          <section><h3>Solution</h3><p>{study.solution}</p></section>
        </div>
        <ArchitectureDiagram steps={project.architecture} titleId={architectureId} />
        <section>
          <h3
            className="project-stack-title"
            ref={stackHeading}
            tabIndex={-1}
            aria-describedby={technology ? selectedId : undefined}
          >
            Technology stack
          </h3>
          <ul className="project-tags" role="list">
            {project.technologies.map((item) => (
              <li
                key={item}
                id={item === technology ? selectedId : undefined}
                data-selected={item === technology || undefined}
                className="interest-chip"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
        <div className="project-study-grid">
          <section>
            <h3>Implementation</h3>
            <ul className="project-list">{study.implementation.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section><h3>Engineering challenge</h3><p>{study.challenge}</p></section>
          <section><h3>Evaluation approach</h3><p>{study.evaluation}</p></section>
          <section><h3>Current limitations</h3><p>{study.limitations}</p></section>
        </div>
        <section className="project-future">
          <h3>Future improvements</h3>
          <ul className="project-list">{study.future.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <Button href={project.repository}>View {project.name} repository</Button>
      </div>
    </dialog>
  )
}
