export interface Insight {
  id: string
  userId: string
  parentId: string | null
  content: string
  category: 'value' | 'fear' | 'pattern' | 'contradiction' | 'shadow' | null
  depth: number
  confidence: number
  sourceSessionId: string | null
  sourceMessageId: string | null
  explored: boolean
  createdAt: string
  updatedAt: string
}

export interface InsightNode extends Insight {
  childrenCount: number
  children?: InsightNode[]
  x?: number
  y?: number
  radius?: number
}

export interface Contradiction {
  id: string
  userId: string
  insightAId: string
  insightBId: string
  description: string
  resolved: boolean
  sourceSessionId: string | null
  createdAt: string
}

export interface FractalTree {
  nodes: InsightNode[]
  contradictions: Contradiction[]
  maxDepth: number
  totalNodes: number
}
