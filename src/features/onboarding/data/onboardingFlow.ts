export interface OnboardingStep {
  id: string
  type: 'intro' | 'question' | 'transition' | 'complete'
  content?: string
  followUp?: string
  placeholder?: string
  responseKey?: string
}

export const onboardingSteps: OnboardingStep[] = [
  {
    id: 'intro',
    type: 'intro',
    content:
      'Most people go their entire life without truly seeing themselves. This will take time. Some of it won\'t feel good.',
  },
  {
    id: 'what-brings-you',
    type: 'question',
    content: 'What brings you here?',
    followUp:
      'Interesting. Most people who end up here have a feeling that something about how they see themselves isn\'t quite right. Let\'s keep going.',
    placeholder: 'Be honest. There are no wrong answers here.',
    responseKey: 'whatBringsYou',
  },
  {
    id: 'blind-spot',
    type: 'question',
    content:
      'If someone who knew you deeply — really deeply — described your biggest blind spot, what would they say?',
    followUp:
      'That took courage to write. Whether it\'s accurate or not, the fact that it came to mind means something. We\'ll come back to this.',
    placeholder: 'Take a moment before you answer.',
    responseKey: 'blindSpot',
  },
  {
    id: 'unquestioned-belief',
    type: 'question',
    content:
      'What\'s something you believe about yourself that you\'ve never questioned?',
    followUp:
      'The beliefs we never question are often the ones running the show. This is where we\'ll start looking.',
    placeholder: 'The first thing that comes to mind is usually the right one.',
    responseKey: 'unquestionedBelief',
  },
  {
    id: 'complete',
    type: 'complete',
    content: 'Let\'s begin.',
  },
]
