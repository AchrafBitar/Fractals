import { DEPTH_WEIGHTS } from '@/config/constants'
import type { DepthFactors } from '@/types/user'

export function calculateDepthLevel(factors: DepthFactors): number {
  const normalized = {
    totalSessions: normalize(factors.totalSessions, 50),
    totalMessages: normalize(factors.totalMessages, 500),
    insightCount: normalize(factors.insightCount, 100),
    maxInsightTreeDepth: normalize(factors.maxInsightTreeDepth, 5),
    contradictionsFound: normalize(factors.contradictionsFound, 20),
    exploredInsightRatio: factors.exploredInsightRatio, // already 0-1
  }

  const weighted =
    normalized.totalSessions * DEPTH_WEIGHTS.totalSessions +
    normalized.totalMessages * DEPTH_WEIGHTS.totalMessages +
    normalized.insightCount * DEPTH_WEIGHTS.insightCount +
    normalized.maxInsightTreeDepth * DEPTH_WEIGHTS.maxInsightTreeDepth +
    normalized.contradictionsFound * DEPTH_WEIGHTS.contradictionsFound +
    normalized.exploredInsightRatio * DEPTH_WEIGHTS.exploredInsightRatio

  // Logarithmic curve for diminishing returns
  const depth = Math.round(10 * Math.log10(1 + weighted * 9))
  return Math.min(10, Math.max(0, depth))
}

function normalize(value: number, maxExpected: number): number {
  return Math.min(1, value / maxExpected)
}
