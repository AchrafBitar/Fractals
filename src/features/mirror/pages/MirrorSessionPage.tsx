import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useChatStore } from '@/stores/useChatStore'
import { useAIMirror } from '@/hooks/useAIMirror'
import { ChatBubble } from '../components/ChatBubble'
import { ChatInput } from '../components/ChatInput'
import { StreamingResponse } from '../components/StreamingResponse'
import { GlowText } from '@/components/ui/GlowText'

export function MirrorSessionPage() {
  const { messages, isStreaming } = useChatStore()
  const { sendMessage } = useAIMirror()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isStreaming])

  return (
    <div className="flex flex-col h-full">
      {/* Chat area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.length === 0 && (
            <EmptyState />
          )}

          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}

          <StreamingResponse />
        </div>
      </div>

      {/* Input */}
      <ChatInput onSend={sendMessage} disabled={isStreaming} />
    </div>
  )
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4"
    >
      <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center mb-6">
        <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-gold/30" />
        </div>
      </div>

      <GlowText as="h2" className="text-2xl font-display mb-3">
        The Mirror
      </GlowText>

      <p className="text-muted-light text-sm max-w-md leading-relaxed">
        Say what's on your mind. The mirror doesn't judge — but it won't play along either.
        Be honest, and it'll be honest back.
      </p>

      <div className="mt-8 space-y-2 text-xs text-muted">
        <p>Try starting with:</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {[
            "I've been thinking about...",
            "Something I never admit is...",
            "I keep telling myself that...",
          ].map((prompt) => (
            <span
              key={prompt}
              className="px-3 py-1.5 rounded-full border border-border text-muted-light"
            >
              {prompt}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
