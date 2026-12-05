import { useEffect, useSyncExternalStore } from 'react'
import { githubActivityResource, githubProfileResource } from '../services/github'
import { leetcodeResource } from '../services/leetcode'

const resources = [githubProfileResource, githubActivityResource, leetcodeResource] as const

function loadStats() {
  resources.forEach((resource) => resource.load())
}

export function useDeveloperStats(enabled: boolean) {
  const github = useSyncExternalStore(
    githubProfileResource.subscribe, githubProfileResource.getSnapshot, githubProfileResource.getInitialSnapshot,
  )
  const activity = useSyncExternalStore(
    githubActivityResource.subscribe, githubActivityResource.getSnapshot, githubActivityResource.getInitialSnapshot,
  )
  const leetcode = useSyncExternalStore(
    leetcodeResource.subscribe, leetcodeResource.getSnapshot, leetcodeResource.getInitialSnapshot,
  )

  useEffect(() => {
    if (!enabled) return

    loadStats()
    window.addEventListener('focus', loadStats)
    return () => window.removeEventListener('focus', loadStats)
  }, [enabled])

  return { github, activity, leetcode, refresh: () => resources.map((resource) => resource.load(true)).some(Boolean) }
}
