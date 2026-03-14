import { create } from 'zustand'
import type { ChatMessage, ExtractedInsight, ExtractedContradiction } from '@/types/chat'

interface ChatState {
  messages: ChatMessage[]
  activeSessionId: string | null
  isStreaming: boolean
  pendingInsights: ExtractedInsight[]
  pendingContradictions: ExtractedContradiction[]
  streamingContent: string
  setActiveSession: (sessionId: string) => void
  addMessage: (message: ChatMessage) => void
  setMessages: (messages: ChatMessage[]) => void
  setStreaming: (streaming: boolean) => void
  appendStreamContent: (content: string) => void
  clearStreamContent: () => void
  addPendingInsight: (insight: ExtractedInsight) => void
  addPendingContradiction: (contradiction: ExtractedContradiction) => void
  clearPending: () => void
  reset: () => void
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  activeSessionId: null,
  isStreaming: false,
  pendingInsights: [],
  pendingContradictions: [],
  streamingContent: '',

  setActiveSession: (sessionId) => set({ activeSessionId: sessionId }),

  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),

  setMessages: (messages) => set({ messages }),

  setStreaming: (streaming) => set({ isStreaming: streaming }),

  appendStreamContent: (content) =>
    set((state) => ({ streamingContent: state.streamingContent + content })),

  clearStreamContent: () => set({ streamingContent: '' }),

  addPendingInsight: (insight) =>
    set((state) => ({ pendingInsights: [...state.pendingInsights, insight] })),

  addPendingContradiction: (contradiction) =>
    set((state) => ({
      pendingContradictions: [...state.pendingContradictions, contradiction],
    })),

  clearPending: () => set({ pendingInsights: [], pendingContradictions: [] }),

  reset: () =>
    set({
      messages: [],
      activeSessionId: null,
      isStreaming: false,
      pendingInsights: [],
      pendingContradictions: [],
      streamingContent: '',
    }),
}))
