import { ChevronRight } from 'lucide-react'
import type { ArchitectureStep } from '../../data/projects'

export function ArchitectureDiagram({ steps, titleId }: { steps: readonly ArchitectureStep[]; titleId: string }) {
  return (
    <figure className="project-architecture" aria-labelledby={titleId}>
      <figcaption id={titleId}>Architecture</figcaption>
      <ol className="project-pipeline" role="list">
        {steps.map(({ label, planned }, index) => (
          <li key={label}>
            <span className="project-pipeline-node" data-planned={planned || undefined}>
              {label}
              {planned && <small>Planned</small>}
            </span>
            {index < steps.length - 1 && <ChevronRight className="project-pipeline-connector" size={16} aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </figure>
  )
}
