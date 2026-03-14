import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { GlowText } from '@/components/ui/GlowText'

interface OnboardingIntroProps {
  onReady: () => void
}

export function OnboardingIntro({ onReady }: OnboardingIntroProps) {
  const words = 'Most people go their entire life without truly seeing themselves.'.split(' ')
  const secondLine = 'This will take time. Some of it won\'t feel good.'.split(' ')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 max-w-lg mx-auto text-center"
    >
      <div className="mb-12">
        <p className="text-xl leading-relaxed text-white/90 font-light">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.4 }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </p>

        <p className="text-lg leading-relaxed text-muted-light mt-6 font-light">
          {secondLine.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3 + words.length * 0.12 + 0.5 + i * 0.12,
                duration: 0.4,
              }}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 0.3 + (words.length + secondLine.length) * 0.12 + 1,
          duration: 0.8,
        }}
      >
        <GlowText pulse>
          <Button variant="gold" size="lg" onClick={onReady}>
            Ready
          </Button>
        </GlowText>
      </motion.div>
    </motion.div>
  )
}
