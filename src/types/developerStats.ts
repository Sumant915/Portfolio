export interface GitHubProfileStats {
  repositories?: number
  followers?: number
  following?: number
}

export interface GitHubActivity {
  id: string
  kind: 'push' | 'pull' | 'create' | 'release'
  action: string
  repository: string
  url: string
  date: string
}

export interface LeetCodeStats {
  total: number
  easy: number
  medium: number
  hard: number
}

export type StatsIssue = 'rate-limit' | 'timeout' | 'network' | 'invalid' | 'unavailable'

export interface StatsSnapshot<T> {
  status: 'idle' | 'loading' | 'ready' | 'error'
  data: { value: T; fetchedAt: number } | null
  issue?: StatsIssue
}
