import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { OnboardingStep } from '../data/onboardingFlow'

interface OnboardingConversationProps {
  step: OnboardingStep
  onSubmit: (response: string) => void
}

export function OnboardingConversation({ step, onSubmit }: OnboardingConversationProps) {
  const [response, setResponse] = useState('')
  const [showFollowUp, setShowFollowUp] = useState(false)
  const [questionVisible, setQuestionVisible] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    setResponse('')
    setShowFollowUp(false)
    setQuestionVisible(false)
    const timer = setTimeout(() => setQuestionVisible(true), 300)
    return () => clearTimeout(timer)
  }, [step.id])

  useEffect(() => {
    if (questionVisible && inputRef.current) {
      inputRef.current.focus()
    }
  }, [questionVisible])

  const handleSubmit = () => {
    if (!response.trim()) return

    if (step.followUp && !showFollowUp) {
      setShowFollowUp(true)
      // After showing follow-up, auto-advance after delay
      setTimeout(() => {
        onSubmit(response.trim())
      }, 3000)
      return
    }

    onSubmit(response.trim())
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 max-w-lg mx-auto"
    >
      <AnimatePresence mode="wait">
        {questionVisible && (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            {/* Question */}
            <TypewriterText text={step.content || ''} className="text-xl text-white/90 font-light mb-8" />

            {/* Input area */}
            {!showFollowUp && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: (step.content?.length || 0) * 0.03 + 0.5 }}
              >
                <textarea
                  ref={inputRef}
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={step.placeholder}
                  rows={3}
                  className="w-full bg-transparent border-b border-border-light text-white resize-none focus:outline-none focus:border-gold/40 placeholder:text-muted/40 text-base leading-relaxed py-2 transition-colors"
                />
                <div className="flex justify-end mt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmit}
                    disabled={!response.trim()}
                    className="text-sm text-gold disabled:text-muted disabled:cursor-not-allowed transition-colors"
                  >
                    Continue →
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Follow-up response */}
            {showFollowUp && step.followUp && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-8"
              >
                <TypewriterText
                  text={step.followUp}
                  className="text-muted-light font-light leading-relaxed"
                  speed={30}
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function TypewriterText({
  text,
  className,
  speed = 35,
}: {
  text: string
  className?: string
  speed?: number
}) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(interval)
        setDone(true)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed])

  return (
    <p className={className}>
      {displayed}
      {!done && <span className="animate-pulse text-gold">|</span>}
    </p>
  )
}
