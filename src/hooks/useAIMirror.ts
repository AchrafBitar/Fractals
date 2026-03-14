import { useCallback } from 'react'
import { useChatStore } from '@/stores/useChatStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { useOnboardingStore } from '@/stores/useOnboardingStore'
import { extractFromResponse } from '@/lib/ai/insightExtractor'
import { buildSystemPrompt } from '@/lib/ai/systemPrompt'
import type { ChatMessage } from '@/types/chat'

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions'

export function useAIMirror() {
  const {
    messages,
    activeSessionId,
    isStreaming,
    setStreaming,
    addMessage,
    appendStreamContent,
    clearStreamContent,
    addPendingInsight,
    addPendingContradiction,
  } = useChatStore()
  const { profile } = useAuthStore()
  const { responses: onboardingResponses } = useOnboardingStore()

  const sendMessage = useCallback(
    async (content: string) => {
      if (isStreaming || !content.trim()) return

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        sessionId: activeSessionId || 'temp',
        role: 'user',
        content: content.trim(),
        createdAt: new Date().toISOString(),
      }

      addMessage(userMessage)
      setStreaming(true)
      clearStreamContent()

      try {
        const systemPrompt = buildSystemPrompt({
          depthLevel: profile?.depthLevel ?? 0,
          insights: [],
          contradictions: [],
          sessionHistory: '',
          tier: profile?.subscriptionTier ?? 'free',
          userName: profile?.displayName ?? undefined,
          onboardingResponses,
        })

        const apiMessages = [
          { role: 'system' as const, content: systemPrompt },
          ...messages.slice(-20).map((m) => ({
            role: m.role as 'user' | 'assistant',
            content: m.content,
          })),
          { role: 'user' as const, content: content.trim() },
        ]

        const apiKey = import.meta.env.VITE_OPENAI_API_KEY
        if (!apiKey || apiKey === 'your_openai_api_key') {
          throw new Error('OpenAI API key not configured')
        }

        const response = await fetch(OPENAI_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o',
            messages: apiMessages,
            stream: true,
            temperature: 0.85,
            max_tokens: 800,
          }),
        })

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`)
        }

        const reader = response.body?.getReader()
        if (!reader) throw new Error('No response stream')

        const decoder = new TextDecoder()
        let fullContent = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n').filter((line) => line.startsWith('data: '))

          for (const line of lines) {
            const data = line.slice(6)
            if (data === '[DONE]') continue

            try {
              const parsed = JSON.parse(data)
              const delta = parsed.choices?.[0]?.delta?.content
              if (delta) {
                fullContent += delta
                appendStreamContent(delta)
              }
            } catch {
              // Skip malformed chunks
            }
          }
        }

        // Process complete response
        const extraction = extractFromResponse(fullContent)

        const assistantMessage: ChatMessage = {
          id: crypto.randomUUID(),
          sessionId: activeSessionId || 'temp',
          role: 'assistant',
          content: extraction.cleanContent,
          metadata: {
            insights: extraction.insights,
            contradictions: extraction.contradictions,
            reflectionPrompt: extraction.reflectionPrompt ?? undefined,
          },
          createdAt: new Date().toISOString(),
        }

        addMessage(assistantMessage)

        // Queue insights and contradictions
        for (const insight of extraction.insights) {
          addPendingInsight(insight)
        }
        for (const contradiction of extraction.contradictions) {
          addPendingContradiction(contradiction)
        }
      } catch (error) {
        const errorMessage: ChatMessage = {
          id: crypto.randomUUID(),
          sessionId: activeSessionId || 'temp',
          role: 'assistant',
          content:
            error instanceof Error && error.message.includes('API key')
              ? 'The mirror needs to be configured. Add your OpenAI API key to the .env file.'
              : 'Something went wrong. The mirror is temporarily unavailable.',
          createdAt: new Date().toISOString(),
        }
        addMessage(errorMessage)
      } finally {
        setStreaming(false)
        clearStreamContent()
      }
    },
    [
      isStreaming,
      activeSessionId,
      messages,
      profile,
      onboardingResponses,
      addMessage,
      setStreaming,
      appendStreamContent,
      clearStreamContent,
      addPendingInsight,
      addPendingContradiction,
    ]
  )

  return { sendMessage, isStreaming }
}
