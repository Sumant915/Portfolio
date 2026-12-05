import type { LeetCodeStats } from '../../types/developerStats'

const formatCount = new Intl.NumberFormat()

const difficulties = [
  { key: 'easy', label: 'Easy' },
  { key: 'medium', label: 'Medium' },
  { key: 'hard', label: 'Hard' },
] as const

export function SolvedBreakdown({ stats }: { stats: LeetCodeStats }) {
  return (
    <figure className="developer-breakdown">
      <div className="developer-solved-total">
        <strong>{formatCount.format(stats.total)}</strong>
        <span>Problems solved</span>
      </div>
      <figcaption>Difficulty breakdown</figcaption>
      <div className="developer-distribution" aria-hidden="true">
        {difficulties.map(({ key }) => stats[key] > 0 && (
          <span key={key} className={`developer-difficulty-${key}`} style={{ flexGrow: stats[key] }} />
        ))}
      </div>
      <dl>
        {difficulties.map(({ key, label }) => (
          <div key={key} className={`developer-difficulty-${key}`}>
            <dt>{label}</dt>
            <dd>{formatCount.format(stats[key])}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}
