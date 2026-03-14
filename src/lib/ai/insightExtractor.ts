import type { ExtractedInsight, ExtractedContradiction } from '@/types/chat'

interface ExtractionResult {
  cleanContent: string
  insights: ExtractedInsight[]
  contradictions: ExtractedContradiction[]
  reflectionPrompt: string | null
}

export function extractFromResponse(content: string): ExtractionResult {
  const insights: ExtractedInsight[] = []
  const contradictions: ExtractedContradiction[] = []
  let reflectionPrompt: string | null = null

  // Extract insights: [INSIGHT: category="value" content="..." parent="..."]
  const insightRegex = /\[INSIGHT:\s*category="([^"]*?)"\s*content="([^"]*?)"(?:\s*parent="([^"]*?)")?\]/g
  let match: RegExpExecArray | null

  while ((match = insightRegex.exec(content)) !== null) {
    insights.push({
      content: match[2],
      category: match[1] as ExtractedInsight['category'],
      parentContent: match[3] || undefined,
      confidence: 0.6,
    })
  }

  // Extract contradictions: [CONTRADICTION: a="..." b="..."]
  const contradictionRegex = /\[CONTRADICTION:\s*a="([^"]*?)"\s*b="([^"]*?)"\]/g
  while ((match = contradictionRegex.exec(content)) !== null) {
    contradictions.push({
      sideA: match[1],
      sideB: match[2],
      description: `"${match[1]}" vs "${match[2]}"`,
    })
  }

  // Extract reflection: [REFLECT: prompt="..."]
  const reflectRegex = /\[REFLECT:\s*prompt="([^"]*?)"\]/
  const reflectMatch = reflectRegex.exec(content)
  if (reflectMatch) {
    reflectionPrompt = reflectMatch[1]
  }

  // Clean the content by removing all tags
  const cleanContent = content
    .replace(/\[INSIGHT:[^\]]*\]/g, '')
    .replace(/\[CONTRADICTION:[^\]]*\]/g, '')
    .replace(/\[REFLECT:[^\]]*\]/g, '')
    .trim()

  return { cleanContent, insights, contradictions, reflectionPrompt }
}
