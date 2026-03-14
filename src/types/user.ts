export interface UserProfile {
  id: string
  displayName: string | null
  avatarUrl: string | null
  onboardingCompleted: boolean
  depthLevel: number
  totalSessions: number
  totalMessages: number
  subscriptionTier: 'free' | 'premium'
  createdAt: string
  updatedAt: string
}

export type DepthLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10

export interface DepthFactors {
  totalSessions: number
  totalMessages: number
  insightCount: number
  maxInsightTreeDepth: number
  contradictionsFound: number
  exploredInsightRatio: number
}
