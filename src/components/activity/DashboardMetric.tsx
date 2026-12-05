import type { LucideIcon } from 'lucide-react'

const formatCount = new Intl.NumberFormat()

interface MetricProps {
  label: string
  count?: number
  icon: LucideIcon
  href: string
  loading: boolean
}

export function DashboardMetric({ label, count, icon: Icon, href, loading }: MetricProps) {
  return (
    <div className="developer-metric">
      <dt><Icon size={16} aria-hidden="true" /><a href={href}>{label}</a></dt>
      <dd>
        {count !== undefined
          ? <span className="developer-metric-value">{formatCount.format(count)}</span>
          : loading
            ? <span className="developer-skeleton developer-metric-placeholder" aria-hidden="true" />
            : <span className="developer-metric-missing">Unavailable</span>}
      </dd>
    </div>
  )
}
