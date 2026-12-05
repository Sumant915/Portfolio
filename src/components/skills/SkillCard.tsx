import { BookOpen, Boxes, BrainCircuit, Code, Database, FlaskConical, Server } from 'lucide-react'
import { projects } from '../../data/projects'
import type { SkillGroup } from '../../data/skills'
import { SkillIcon } from './SkillIcon'

const categoryIcons = {
  programming: Code,
  ml: BrainCircuit,
  data: Database,
  backend: Server,
  genai: BookOpen,
  tools: Boxes,
  exploring: FlaskConical,
}

export function SkillCard({ group, expanded }: { group: SkillGroup; expanded: boolean }) {
  const Icon = categoryIcons[group.id]
  const heading = `skill-group-${group.id}`

  return (
    <details className="skill-card skill-disclosure" data-category={group.id} open={expanded} aria-labelledby={heading}>
      <summary className="skill-card-heading">
        <Icon className="tile-icon" aria-hidden="true" />
        <span id={heading}>{group.title}</span>
        <span className="skill-summary-count">{group.skills.length} skills</span>
      </summary>
      {group.id === 'exploring' && <p className="skill-learning-note">Topics I’m studying and planning to apply.</p>}
      <ul className="skill-entries" role="list">
        {group.skills.map((skill) => {
          const related = projects.filter(({ id }) => skill.projectIds?.includes(id))

          return (
            <li className="skill-entry" key={skill.name}>
              <span className="skill-glyph"><SkillIcon name={skill.name} fallback={Icon} /></span>
              <div className="skill-entry-content">
                <strong>{skill.name}</strong>
                {skill.context && <span className="skill-context">{skill.context}</span>}
                {related.length > 0 && (
                  <div className="skill-evidence">
                    {related.map(({ id, name, repository }) => (
                      <a key={id} data-project={id} href={repository} aria-label={`${name} repository for ${skill.name}`}>
                        {name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </details>
  )
}
