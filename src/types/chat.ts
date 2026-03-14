export interface ChatMessage {
  id: string
  sessionId: string
  role: 'user' | 'assistant' | 'system'
  content: string
  metadata?: MessageMetadata
  createdAt: string
}

export interface MessageMetadata {
  insights?: ExtractedInsight[]
  contradictions?: ExtractedContradiction[]
  reflectionPrompt?: string
  emotionTags?: string[]
}

export interface ExtractedInsight {
  content: string
  category?: 'value' | 'fear' | 'pattern' | 'contradiction' | 'shadow'
  parentContent?: string
  confidence?: number
}

export interface ExtractedContradiction {
  sideA: string
  sideB: string
  description: string
}

export interface Session {
  id: string
  userId: string
  title: string | null
  depthAtStart: number
  depthAtEnd: number | null
  topics: string[]
  status: 'active' | 'completed' | 'abandoned'
  insightCount: number
  createdAt: string
  completedAt: string | null
}

export interface AIStreamChunk {
  type: 'text' | 'done' | 'error'
  content: string
}
