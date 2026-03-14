import { motion } from 'framer-motion'
import { useAuthStore } from '@/stores/useAuthStore'
import { Card } from '@/components/ui/Card'
import { GlowText } from '@/components/ui/GlowText'

export function ProfilePage() {
  const { profile } = useAuthStore()

  if (!profile) return null

  const depthPercentage = (profile.depthLevel / 10) * 100

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-surface border border-gold/20 mx-auto mb-4 flex items-center justify-center">
            <span className="text-2xl text-gold font-display">
              {(profile.displayName || 'U')[0].toUpperCase()}
            </span>
          </div>
          <GlowText as="h1" className="text-2xl font-display">
            {profile.displayName || 'Unknown'}
          </GlowText>
          <p className="text-muted text-sm mt-1">
            Member since {new Date(profile.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Depth progress */}
        <Card variant="glow">
          <h3 className="text-sm text-muted-light mb-3">Depth Level</h3>
          <div className="flex items-end gap-4 mb-3">
            <span className="text-4xl font-display text-gold">{profile.depthLevel}</span>
            <span className="text-muted text-sm pb-1">/ 10</span>
          </div>
          <div className="h-2 bg-deep-blue rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${depthPercentage}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-purple via-gold-dim to-gold rounded-full"
            />
          </div>
          <p className="text-xs text-muted mt-2">
            {profile.depthLevel <= 3 && 'Surface level. The mirror is still learning who you are.'}
            {profile.depthLevel > 3 && profile.depthLevel <= 6 && 'Getting deeper. Patterns are emerging.'}
            {profile.depthLevel > 6 && profile.depthLevel <= 8 && 'Deep. The mirror sees what you hide from yourself.'}
            {profile.depthLevel > 8 && 'Profound. You\'ve looked where most people refuse to.'}
          </p>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card variant="bordered">
            <p className="text-2xl font-display text-white">{profile.totalSessions}</p>
            <p className="text-xs text-muted mt-1">Sessions</p>
          </Card>
          <Card variant="bordered">
            <p className="text-2xl font-display text-white">{profile.totalMessages}</p>
            <p className="text-xs text-muted mt-1">Messages</p>
          </Card>
        </div>

        {/* Tier */}
        <Card variant="bordered">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm text-white">
                {profile.subscriptionTier === 'premium' ? 'Premium' : 'Free'} Tier
              </h3>
              <p className="text-xs text-muted mt-0.5">
                {profile.subscriptionTier === 'premium'
                  ? 'Full depth access enabled'
                  : 'Surface-level reflections'}
              </p>
            </div>
            {profile.subscriptionTier === 'free' && (
              <button className="text-xs text-gold hover:text-gold-light transition-colors">
                Upgrade
              </button>
            )}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
