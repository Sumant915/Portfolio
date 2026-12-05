import { developerProfiles } from '../data/profile'
import type { GitHubActivity, GitHubProfileStats } from '../types/developerStats'
import { createStatsResource, isRecord, publicCount } from './publicStats'

const username = developerProfiles.github.username
const userEndpoint = `https://api.github.com/users/${encodeURIComponent(username)}`
const cacheDuration = 15 * 60 * 1000

function parseProfile(raw: unknown): GitHubProfileStats {
  if (!isRecord(raw) || typeof raw.login !== 'string' || raw.login.toLowerCase() !== username.toLowerCase()) {
    throw new Error('Unexpected GitHub profile')
  }

  const profile = {
    repositories: publicCount(raw.public_repos),
    followers: publicCount(raw.followers),
    following: publicCount(raw.following),
  }
  if (Object.values(profile).every((count) => count === undefined)) throw new Error('Missing GitHub metrics')

  return profile
}

const activityTypes = {
  PushEvent: { kind: 'push', action: 'Pushed changes' },
  PullRequestEvent: { kind: 'pull', action: 'Pull request activity' },
  CreateEvent: { kind: 'create', action: 'Created a Git reference' },
  ReleaseEvent: { kind: 'release', action: 'Release activity' },
} as const

function parseActivity(raw: unknown): GitHubActivity[] {
  if (!Array.isArray(raw)) throw new Error('Unexpected GitHub activity')

  const events: GitHubActivity[] = []
  let recognizedShape = raw.length === 0

  for (const item of raw) {
    if (!isRecord(item) || item.public !== true || typeof item.id !== 'string' || typeof item.type !== 'string'
      || typeof item.created_at !== 'string' || !Number.isFinite(Date.parse(item.created_at))
      || !isRecord(item.repo) || typeof item.repo.name !== 'string'
      || !/^[a-z\d-]+\/(?!\.{1,2}$)[a-z\d_.-]+$/i.test(item.repo.name)) continue

    recognizedShape = true
    if (!Object.hasOwn(activityTypes, item.type)) continue

    const { kind, action } = activityTypes[item.type as keyof typeof activityTypes]
    const payload = isRecord(item.payload) ? item.payload : {}
    const number = publicCount(payload.number)
    const repository = item.repo.name
    const repoUrl = `https://github.com/${repository}`
    const url = kind === 'pull' && number ? `${repoUrl}/pull/${number}` : repoUrl

    events.push({
      id: item.id, kind, action, repository, url, date: new Date(item.created_at).toISOString(),
    })
  }
  if (!recognizedShape) throw new Error('No valid GitHub event records')

  return events.sort((first, second) => second.date.localeCompare(first.date)).slice(0, 4)
}

export const githubProfileResource = createStatsResource({ url: userEndpoint, cacheDuration, parse: parseProfile })
export const githubActivityResource = createStatsResource({
  url: `${userEndpoint}/events/public?per_page=15`, cacheDuration, parse: parseActivity,
})
