import { useAuthStore } from '@/stores/useAuthStore'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { GlowText } from '@/components/ui/GlowText'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/config/routes'

interface TierGateProps {
  children: React.ReactNode
  feature?: string
}

export function TierGate({ children, feature }: TierGateProps) {
  const { profile } = useAuthStore()
  const navigate = useNavigate()

  if (profile?.subscriptionTier === 'premium') {
    return <>{children}</>
  }

  return (
    <Card variant="glow" className="text-center py-12 px-8 max-w-md mx-auto">
      <GlowText as="h3" className="text-xl font-display mb-3">
        Go Deeper
      </GlowText>
      <p className="text-muted-light text-sm mb-6">
        {feature
          ? `${feature} is available on the premium tier.`
          : "You've reached the surface. Ready to go deeper?"}
      </p>
      <Button variant="gold" onClick={() => navigate(ROUTES.BILLING)}>
        Unlock Premium
      </Button>
    </Card>
  )
}
