import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'
import type { ReactNode } from 'react'

interface GlowTextProps {
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p'
  pulse?: boolean
  className?: string
  children?: ReactNode
}

export function GlowText({
  as: Tag = 'span',
  pulse = false,
  className,
  children,
}: GlowTextProps) {
  if (pulse) {
    return (
      <motion.span
        className={cn(
          'text-gold',
          'drop-shadow-[0_0_12px_rgba(201,168,76,0.4)]',
          className
        )}
        animate={{
          textShadow: [
            '0 0 12px rgba(201,168,76,0.4)',
            '0 0 20px rgba(201,168,76,0.6)',
            '0 0 12px rgba(201,168,76,0.4)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.span>
    )
  }

  return (
    <Tag
      className={cn(
        'text-gold',
        'drop-shadow-[0_0_12px_rgba(201,168,76,0.4)]',
        className
      )}
    >
      {children}
    </Tag>
  )
}
