import type { LucideIcon } from 'lucide-react'
import { brandGlyphs } from './brandGlyphs'

const brandBySkill: Readonly<Record<string, keyof typeof brandGlyphs | undefined>> = {
  Python: 'python',
  'C++': 'cplusplus',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  'Scikit-learn': 'scikitlearn',
  Pandas: 'pandas',
  NumPy: 'numpy',
  PostgreSQL: 'postgresql',
  TimescaleDB: 'timescale',
  MySQL: 'mysql',
  FastAPI: 'fastapi',
  Docker: 'docker',
  Git: 'git',
  GitHub: 'github',
  'Jupyter Notebook': 'jupyter',
}

export function SkillIcon({ name, fallback: Fallback }: { name: string; fallback: LucideIcon }) {
  const brand = brandBySkill[name]

  return brand ? (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={brandGlyphs[brand]} />
    </svg>
  ) : (
    <Fallback aria-hidden="true" />
  )
}
