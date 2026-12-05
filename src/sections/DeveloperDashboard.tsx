import {
  Binary, CalendarDays, CircleDot, GitFork, GitPullRequest, History, Package, Plus, RefreshCw, Tag, UserRound, Users,
} from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { DashboardMetric } from '../components/activity/DashboardMetric'
import { SolvedBreakdown } from '../components/activity/SolvedBreakdown'
import { Section } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { developerProfiles } from '../data/profile'
import { useDeveloperStats } from '../hooks/useDeveloperStats'
import { leetcodeSource } from '../services/leetcode'
import type { GitHubActivity, GitHubProfileStats, LeetCodeStats, StatsIssue, StatsSnapshot } from '../types/developerStats'

const fetchedDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })
const eventDate = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
const githubUrl = developerProfiles.github.url
const leetcodeUrl = developerProfiles.leetcode.url

const messages: Record<StatsIssue, string> = {
  'rate-limit': 'The provider is rate-limiting requests. Try again later.',
  timeout: 'The provider took too long to respond.',
  network: 'The provider could not be reached.',
  invalid: 'The provider returned incomplete or invalid data.',
  unavailable: 'The provider is temporarily unavailable.',
}

function isLoading<T>({ status, data }: StatsSnapshot<T>) {
  return !data && (status === 'idle' || status === 'loading')
}

function StatsStatus<T>({ snapshot }: { snapshot: StatsSnapshot<T> }) {
  const fetchedAt = snapshot.data?.fetchedAt
  let status: ReactNode = 'Waiting to load public data.'

  if (snapshot.status === 'loading') {
    status = snapshot.data ? 'Refreshing public data.' : 'Loading public data.'
  } else if (snapshot.status === 'error' && snapshot.issue) {
    status = messages[snapshot.issue]
  } else if (snapshot.status === 'ready') {
    status = null
  }

  return (
    <div className="developer-status" data-state={snapshot.status} role="status">
      {status && <p>{status}</p>}
      {fetchedAt !== undefined && (
        <p>{snapshot.status === 'error' ? 'Cached data fetched ' : 'Last fetched '}<time dateTime={new Date(fetchedAt).toISOString()}>{fetchedDate.format(fetchedAt)}</time></p>
      )}
    </div>
  )
}

function GitHubOverview({ snapshot }: { snapshot: StatsSnapshot<GitHubProfileStats> }) {
  const stats = snapshot.data?.value
  const loading = isLoading(snapshot)

  return (
    <Card className="developer-card developer-github" aria-labelledby="developer-github-title">
      <header className="developer-card-heading">
        <GitFork className="tile-icon" aria-hidden="true" />
        <div>
          <h3 id="developer-github-title">GitHub</h3>
          <p>@{developerProfiles.github.username}</p>
        </div>
      </header>
      <dl className="developer-metrics">
        <DashboardMetric label="Public repositories" count={stats?.repositories} icon={Package} href={`${githubUrl}?tab=repositories`} loading={loading} />
        <DashboardMetric label="Followers" count={stats?.followers} icon={Users} href={`${githubUrl}?tab=followers`} loading={loading} />
        <DashboardMetric label="Following" count={stats?.following} icon={UserRound} href={`${githubUrl}?tab=following`} loading={loading} />
      </dl>
      <StatsStatus snapshot={snapshot} />
      <p className="developer-source">Source: <a href="https://docs.github.com/en/rest/users/users#get-a-user">GitHub public REST API</a></p>
      <Button href={githubUrl}>GitHub profile</Button>
    </Card>
  )
}

function LeetCodeOverview({ snapshot }: { snapshot: StatsSnapshot<LeetCodeStats> }) {
  return (
    <Card className="developer-card developer-leetcode" aria-labelledby="developer-leetcode-title">
      <header className="developer-card-heading">
        <Binary className="tile-icon tile-icon-violet" aria-hidden="true" />
        <div>
          <h3 id="developer-leetcode-title">LeetCode</h3>
          <p>@{developerProfiles.leetcode.username}</p>
        </div>
      </header>
      <div className="developer-solved-slot">
        {snapshot.data ? <SolvedBreakdown stats={snapshot.data.value} /> : isLoading(snapshot) ? (
          <div className="developer-chart-placeholder" aria-hidden="true">
            <span className="developer-skeleton" />
            <span className="developer-skeleton" />
            <span className="developer-skeleton" />
          </div>
        ) : <p>See the official profile for solved totals and the difficulty breakdown.</p>}
      </div>
      <StatsStatus snapshot={snapshot} />
      <p className="developer-source">Source: <a href={leetcodeSource}>Alfa LeetCode API</a> (community-maintained)</p>
      <Button href={leetcodeUrl}>Official LeetCode profile</Button>
    </Card>
  )
}

const eventIcons = { push: GitFork, pull: GitPullRequest, create: Plus, release: Tag }

function RecentActivity({ snapshot }: { snapshot: StatsSnapshot<GitHubActivity[]> }) {
  const events = snapshot.data?.value

  return (
    <Card className="developer-card developer-activity" aria-labelledby="developer-events-title">
      <header className="developer-card-heading">
        <History className="tile-icon" aria-hidden="true" />
        <div>
          <h3 id="developer-events-title">Recent public activity</h3>
          <p>A selection of recent events from GitHub’s public feed.</p>
        </div>
      </header>
      <div className="developer-event-slot">
        {events?.length ? (
          <ol className="developer-events" role="list">
            {events.map(({ id, kind, action, repository, url, date }) => {
              const Icon = eventIcons[kind]

              return (
                <li key={id}>
                  <Icon className="developer-event-icon" size={17} aria-hidden="true" />
                  <div><strong>{action}</strong><a href={url}>{repository}</a></div>
                  <time dateTime={date}>{eventDate.format(new Date(date))}</time>
                </li>
              )
            })}
          </ol>
        ) : isLoading(snapshot) ? (
          <div className="developer-event-placeholder" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => <span className="developer-skeleton" key={index} />)}
          </div>
        ) : (
          <p>{events ? 'No matching events in the latest public feed.' : 'Recent events are unavailable here. Visit GitHub for current activity.'}</p>
        )}
      </div>
      <StatsStatus snapshot={snapshot} />
    </Card>
  )
}

function ContributionLink() {
  return (
    <Card className="developer-card developer-contributions" aria-labelledby="developer-contributions-title">
      <header className="developer-card-heading">
        <CalendarDays className="tile-icon tile-icon-violet" aria-hidden="true" />
        <div>
          <h3 id="developer-contributions-title">Contribution calendar</h3>
          <p>Official GitHub history</p>
        </div>
      </header>
      <p>GitHub’s profile shows the contribution graph and its daily breakdown. Recent public events reflect a limited activity window.</p>
      <Button href={githubUrl}>View GitHub contribution graph</Button>
    </Card>
  )
}

export function DeveloperDashboard() {
  const root = useRef<HTMLDivElement>(null)
  const [nearby, setNearby] = useState(() => typeof IntersectionObserver === 'undefined')
  const [refreshFeedback, setRefreshFeedback] = useState('')
  const stats = useDeveloperStats(nearby)
  const busy = [stats.github, stats.activity, stats.leetcode].some(({ status }) => status === 'loading')

  useEffect(() => {
    if (nearby || !root.current) return

    const observer = new IntersectionObserver((entries) => {
      if (entries.some(({ isIntersecting }) => isIntersecting)) {
        setNearby(true)
        observer.disconnect()
      }
    }, { rootMargin: '450px 0px' })

    observer.observe(root.current)
    return () => observer.disconnect()
  }, [nearby])

  function refresh() {
    if (busy) return
    setNearby(true)
    setRefreshFeedback(stats.refresh() ? '' : 'Refresh is on cooldown. Try again later.')
  }

  return (
    <Section
      id="activity"
      variant="feature"
      kicker="Public profiles"
      title="Developer activity"
      subtitle="A look at recent GitHub work and LeetCode problem solving."
    >
      <div ref={root}>
        <div className="developer-toolbar">
          <p><CircleDot size={15} aria-hidden="true" /> Public data from GitHub and LeetCode</p>
          <Button onClick={refresh} aria-disabled={busy}>
            <RefreshCw size={16} aria-hidden="true" />
            {busy ? 'Refreshing data' : 'Refresh data'}
          </Button>
        </div>
        <p className="developer-refresh-feedback" role="status">{refreshFeedback}</p>
        <div className="developer-grid" data-requesting={busy}>
          <GitHubOverview snapshot={stats.github} />
          <LeetCodeOverview snapshot={stats.leetcode} />
          <RecentActivity snapshot={stats.activity} />
          <ContributionLink />
        </div>
      </div>
    </Section>
  )
}
