import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'
import type { ChatMessage } from '@/types/chat'

interface ChatBubbleProps {
  message: ChatMessage
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('flex', isUser ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed',
          isUser
            ? 'bg-surface-light text-white border border-gold/10 rounded-br-sm'
            : 'bg-surface text-white/90 border border-border rounded-bl-sm'
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>

        {/* Reflection prompt */}
        {message.metadata?.reflectionPrompt && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-gold/80 text-xs uppercase tracking-wider mb-1">
              Sit with this
            </p>
            <p className="text-muted-light italic text-sm">
              {message.metadata.reflectionPrompt}
            </p>
          </div>
        )}

        {/* Extracted insights indicator */}
        {message.metadata?.insights && message.metadata.insights.length > 0 && (
          <div className="mt-2 flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs text-gold/60">
              {message.metadata.insights.length} insight{message.metadata.insights.length > 1 ? 's' : ''} discovered
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
