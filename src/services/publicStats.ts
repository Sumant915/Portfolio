import type { StatsIssue, StatsSnapshot } from '../types/developerStats'

const maximumCacheAge = 24 * 60 * 60 * 1000
const minimumRefreshInterval = 60 * 1000
const requestTimeout = 12 * 1000

interface StatsEndpoint<T> {
  url: string
  cacheDuration: number
  parse: (raw: unknown) => T
}

class StatsRequestError extends Error {
  readonly issue: StatsIssue
  readonly retryAt: number

  constructor(issue: StatsIssue, retryAt = 0) {
    super(issue)
    this.issue = issue
    this.retryAt = retryAt
  }
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function publicCount(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : undefined
}

function readRetryAt(response: Response) {
  const now = Date.now()
  const retry = response.headers.get('retry-after')
  if (retry) {
    const date = /^\d+$/.test(retry) ? now + Number(retry) * 1000 : Date.parse(retry)
    if (Number.isFinite(date) && date > now) return date
  }

  const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000
  return response.headers.get('x-ratelimit-remaining') === '0' && Number.isFinite(reset) && reset > now ? reset : 0
}

async function verifyResponse(response: Response) {
  if (response.ok) return

  const retryAt = readRetryAt(response)
  const message = response.status === 403 ? await response.text() : ''
  const limited = response.status === 429 || (response.status === 403 && (retryAt > 0 || /rate limit/i.test(message)))
  throw new StatsRequestError(limited ? 'rate-limit' : 'unavailable', retryAt)
}

export function createStatsResource<T>({ url, cacheDuration, parse }: StatsEndpoint<T>) {
  const key = `portfolio:developer-stats:v1:${url}`
  const initial: StatsSnapshot<T> = { status: 'idle', data: null }
  const listeners = new Set<() => void>()
  let snapshot = initial
  let hydrated = false
  let nextRequestAt = 0
  let active: AbortController | undefined

  function publish(next: StatsSnapshot<T>) {
    snapshot = next
    listeners.forEach((listener) => listener())
  }

  function hydrate() {
    if (hydrated) return
    hydrated = true

    try {
      const cached: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      if (!isRecord(cached)) return

      const now = Date.now()
      const { fetchedAt, retryAt } = cached
      if (typeof retryAt === 'number' && Number.isFinite(retryAt) && retryAt > now) nextRequestAt = retryAt
      if (typeof fetchedAt !== 'number' || !Number.isFinite(fetchedAt) || fetchedAt > now || now - fetchedAt > maximumCacheAge) return

      const data = { value: parse(cached.raw), fetchedAt }
      const rateLimited = nextRequestAt > now
      nextRequestAt = Math.max(nextRequestAt, fetchedAt + minimumRefreshInterval)
      publish(rateLimited ? { status: 'error', data, issue: 'rate-limit' } : { status: 'ready', data })
    } catch {
      // Continue without a cache when storage or a saved response is invalid.
    }
  }

  function save(retryAt: number, response?: { raw: unknown; fetchedAt: number }) {
    try {
      const cached: unknown = response ?? JSON.parse(localStorage.getItem(key) ?? 'null')
      const previous = isRecord(cached) ? cached : {}
      localStorage.setItem(key, JSON.stringify({ ...previous, retryAt }))
    } catch {
      // In-memory caching still works when persistent storage is unavailable.
    }
  }

  async function request(controller: AbortController) {
    const { signal } = controller
    let timedOut = false
    const timeout = setTimeout(() => {
      timedOut = true
      controller.abort()
    }, requestTimeout)

    try {
      const response = await fetch(url, { credentials: 'omit', signal })
      await verifyResponse(response)
      let raw: unknown
      let value: T
      try {
        raw = await response.json()
        value = parse(raw)
      } catch (error) {
        if (signal.aborted) throw error
        throw new StatsRequestError('invalid')
      }

      signal.throwIfAborted()
      const fetchedAt = Date.now()
      const retryAt = readRetryAt(response)
      nextRequestAt = Math.max(fetchedAt + minimumRefreshInterval, retryAt)
      save(retryAt, { raw, fetchedAt })
      publish({ status: 'ready', data: { value, fetchedAt } })
    } catch (error) {
      if (signal.aborted && !timedOut) return

      const issue = timedOut ? 'timeout' : error instanceof StatsRequestError ? error.issue : 'network'
      const retryAt = error instanceof StatsRequestError ? error.retryAt : 0
      nextRequestAt = Math.max(Date.now() + minimumRefreshInterval, retryAt)
      if (issue === 'rate-limit') save(nextRequestAt)
      publish({ status: 'error', data: snapshot.data, issue })
    } finally {
      clearTimeout(timeout)
      if (active === controller) {
        active = undefined
        if (signal.aborted && !timedOut) {
          publish({ status: snapshot.data ? 'ready' : 'idle', data: snapshot.data })
        }
      }
    }
  }

  return {
    getSnapshot: () => snapshot,
    getInitialSnapshot: () => initial,
    subscribe(listener: () => void) {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
        // Keep a request alive through React's development effect replay.
        setTimeout(() => {
          if (listeners.size === 0) active?.abort()
        }, 0)
      }
    },
    load(force = false) {
      hydrate()
      if (active) return false
      const now = Date.now()
      const data = snapshot.data && now - snapshot.data.fetchedAt <= maximumCacheAge ? snapshot.data : null
      if (now < nextRequestAt) {
        if (snapshot.status === 'idle' || snapshot.data !== data) {
          publish({ status: 'error', data, issue: snapshot.issue ?? 'rate-limit' })
        }
        return false
      }
      if (!force && data && now - data.fetchedAt < cacheDuration) return false

      const controller = new AbortController()
      active = controller
      publish({ status: 'loading', data })
      void request(controller)
      return true
    },
  }
}
