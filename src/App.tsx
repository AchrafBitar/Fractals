import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ROUTES } from '@/config/routes'
import { useAuthStore } from '@/stores/useAuthStore'
import { ProtectedRoute } from '@/components/shared/ProtectedRoute'
import { AppShell } from '@/components/layout/AppShell'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { SignupPage } from '@/features/auth/pages/SignupPage'
import { OnboardingPage } from '@/features/onboarding/pages/OnboardingPage'
import { MirrorSessionPage } from '@/features/mirror/pages/MirrorSessionPage'
import { SessionHistoryPage } from '@/features/mirror/pages/SessionHistoryPage'
import { ExplorePage } from '@/features/explore/pages/ExplorePage'
import { ProfilePage } from '@/features/profile/pages/ProfilePage'

export default function App() {
  const { initialize, isLoading } = useAuthStore()

  useEffect(() => {
    initialize()
  }, [initialize])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-deep-blue flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.SIGNUP} element={<SignupPage />} />
        <Route
          path={ROUTES.ONBOARDING}
          element={
            <ProtectedRoute>
              <OnboardingPage />
            </ProtectedRoute>
          }
        />
        <Route
          element={
            <ProtectedRoute requireOnboarding>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route path={ROUTES.MIRROR} element={<MirrorSessionPage />} />
          <Route path={ROUTES.MIRROR_HISTORY} element={<SessionHistoryPage />} />
          <Route path={ROUTES.MIRROR_SESSION} element={<MirrorSessionPage />} />
          <Route path={ROUTES.EXPLORE} element={<ExplorePage />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        </Route>
        <Route path="*" element={<Navigate to={ROUTES.MIRROR} replace />} />
      </Routes>
    </AnimatePresence>
  )
}
