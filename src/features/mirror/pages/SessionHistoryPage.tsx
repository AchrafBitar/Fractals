import { motion } from 'framer-motion'
import { GlowText } from '@/components/ui/GlowText'
import { Card } from '@/components/ui/Card'

export function SessionHistoryPage() {
  // TODO: Fetch sessions from Supabase
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <GlowText as="h1" className="text-2xl font-display mb-6">
        Past Sessions
      </GlowText>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card variant="bordered" className="text-center py-12">
          <p className="text-muted-light text-sm">
            Your session history will appear here as you explore deeper.
          </p>
          <p className="text-muted text-xs mt-2">
            Each conversation with the mirror leaves a trace.
          </p>
        </Card>
      </motion.div>
    </div>
  )
}
