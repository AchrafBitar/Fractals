export const TIER_LIMITS = {
  free: {
    sessionsPerWeek: 3,
    messagesPerSession: 15,
    maxDepthLevel: 3,
    insightExtraction: false,
    contradictionTracking: false,
    shadowWork: false,
    sessionHistoryLimit: 5,
  },
  premium: {
    sessionsPerWeek: Infinity,
    messagesPerSession: Infinity,
    maxDepthLevel: 10,
    insightExtraction: true,
    contradictionTracking: true,
    shadowWork: true,
    sessionHistoryLimit: Infinity,
  },
} as const

export const DEPTH_WEIGHTS = {
  totalSessions: 0.15,
  totalMessages: 0.15,
  insightCount: 0.20,
  maxInsightTreeDepth: 0.20,
  contradictionsFound: 0.15,
  exploredInsightRatio: 0.15,
} as const

export const INSIGHT_CATEGORIES = [
  'value',
  'fear',
  'pattern',
  'contradiction',
  'shadow',
] as const

export const CATEGORY_COLORS: Record<string, string> = {
  value: '#1a6b5a',
  fear: '#1a0a2e',
  pattern: '#0f4c6e',
  contradiction: '#8b2252',
  shadow: '#2d1b4e',
}
