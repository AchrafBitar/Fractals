import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface OnboardingState {
  currentStep: number
  responses: Record<string, string>
  isComplete: boolean
  setStep: (step: number) => void
  nextStep: () => void
  setResponse: (key: string, value: string) => void
  complete: () => void
  reset: () => void
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      currentStep: 0,
      responses: {},
      isComplete: false,

      setStep: (step) => set({ currentStep: step }),

      nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),

      setResponse: (key, value) =>
        set((state) => ({
          responses: { ...state.responses, [key]: value },
        })),

      complete: () => set({ isComplete: true }),

      reset: () => set({ currentStep: 0, responses: {}, isComplete: false }),
    }),
    {
      name: 'fractal-onboarding',
    }
  )
)
