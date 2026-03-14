import { motion } from 'framer-motion'
import { useChatStore } from '@/stores/useChatStore'

export function StreamingResponse() {
  const { streamingContent, isStreaming } = useChatStore()

  if (!isStreaming && !streamingContent) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-start"
    >
      <div className="max-w-[80%] px-4 py-3 rounded-2xl rounded-bl-sm bg-surface border border-border text-sm leading-relaxed text-white/90">
        {streamingContent ? (
          <p className="whitespace-pre-wrap">
            {streamingContent}
            <span className="animate-pulse text-gold">|</span>
          </p>
        ) : (
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>
    </motion.div>
  )
}
