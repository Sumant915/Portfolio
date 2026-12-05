import { developerProfiles } from '../data/profile'
import type { LeetCodeStats } from '../types/developerStats'
import { createStatsResource, isRecord, publicCount } from './publicStats'

export const leetcodeSource = 'https://github.com/alfaarghya/alfa-leetcode-api'

function parseLeetCode(raw: unknown): LeetCodeStats {
  if (!isRecord(raw)) throw new Error('Unexpected LeetCode statistics')

  const total = publicCount(raw.solvedProblem)
  const easy = publicCount(raw.easySolved)
  const medium = publicCount(raw.mediumSolved)
  const hard = publicCount(raw.hardSolved)
  if (total === undefined || easy === undefined || medium === undefined || hard === undefined || total !== easy + medium + hard) {
    throw new Error('Incomplete LeetCode difficulty breakdown')
  }

  return { total, easy, medium, hard }
}

export const leetcodeResource = createStatsResource({
  url: `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(developerProfiles.leetcode.username)}/solved`,
  cacheDuration: 30 * 60 * 1000,
  parse: parseLeetCode,
})
