import { BrainCircuit, ChartNoAxesCombined, ChevronRight, Database, Filter, Plug, Rocket } from 'lucide-react'
import { useState } from 'react'
import { Section } from '../components/layout/Section'
import { SkillCard } from '../components/skills/SkillCard'
import { Button } from '../components/ui/Button'
import { skillFilters, skillGroups, workflowSteps, type SkillCategoryId } from '../data/skills'

type SkillFilter = 'all' | SkillCategoryId

const filters = [{ id: 'all', label: 'All' }, ...skillFilters] as const
const workflowIcons = {
  collect: Database,
  process: Filter,
  train: BrainCircuit,
  evaluate: ChartNoAxesCombined,
  integrate: Plug,
  deploy: Rocket,
}

function EngineeringWorkflow() {
  return (
    <section className="skills-workflow" aria-labelledby="skills-workflow-title">
      <h3 id="skills-workflow-title">Engineering workflow</h3>
      <p>From collecting data to deploying a system when the project calls for it.</p>
      <ol className="skills-workflow-steps" role="list">
        {workflowSteps.map(({ id, label }, index) => {
          const Icon = workflowIcons[id]

          return (
            <li key={id}>
              <div className="skills-workflow-step">
                <Icon className="tile-icon" aria-hidden="true" />
                <span>{label}</span>
              </div>
              {index < workflowSteps.length - 1 && <ChevronRight className="skills-workflow-connector" size={17} aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function Skills() {
  const [filter, setFilter] = useState<SkillFilter>('all')
  const visibleGroups = filter === 'all' ? skillGroups : skillGroups.filter(({ id }) => id === filter)
  const skillCount = visibleGroups.reduce((count, group) => count + group.skills.length, 0)

  return (
    <Section
      id="skills"
      variant="feature"
      kicker="Technical toolkit"
      title="Tools in use."
      subtitle="See where I’ve applied tools and methods in projects and what I’m learning next."
    >
      <div className="skills-toolbar">
        <div className="skills-filters" role="group" aria-label="Filter technical skills">
          {filters.map(({ id, label }) => (
            <Button key={id} onClick={() => setFilter(id)} aria-pressed={filter === id} aria-controls="skill-category-grid">
              {label}
            </Button>
          ))}
        </div>
        <p className="skills-count" role="status">{skillCount} skills</p>
      </div>
      <div id="skill-category-grid" className="skill-grid" data-filter={filter}>
        {visibleGroups.map((group) => <SkillCard group={group} expanded={filter !== 'all'} key={`${filter}-${group.id}`} />)}
      </div>
      <EngineeringWorkflow />
    </Section>
  )
}
