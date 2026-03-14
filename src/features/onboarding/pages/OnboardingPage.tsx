import { AnimatePresence } from 'framer-motion'
import { useOnboardingStore } from '@/stores/useOnboardingStore'
import { onboardingSteps } from '../data/onboardingFlow'
import { OnboardingIntro } from '../components/OnboardingIntro'
import { OnboardingConversation } from '../components/OnboardingConversation'
import { OnboardingComplete } from '../components/OnboardingComplete'

export function OnboardingPage() {
  const { currentStep, nextStep, setResponse } = useOnboardingStore()
  const step = onboardingSteps[currentStep]

  if (!step) return <OnboardingComplete />

  const handleIntroReady = () => {
    nextStep()
  }

  const handleQuestionSubmit = (response: string) => {
    if (step.responseKey) {
      setResponse(step.responseKey, response)
    }
    nextStep()
  }

  return (
    <div className="min-h-screen bg-deep-blue">
      <AnimatePresence mode="wait">
        {step.type === 'intro' && (
          <OnboardingIntro key="intro" onReady={handleIntroReady} />
        )}
        {step.type === 'question' && (
          <OnboardingConversation
            key={step.id}
            step={step}
            onSubmit={handleQuestionSubmit}
          />
        )}
        {step.type === 'complete' && (
          <OnboardingComplete key="complete" />
        )}
      </AnimatePresence>
    </div>
  )
}
