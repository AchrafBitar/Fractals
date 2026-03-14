import { create } from 'zustand'
import { supabase, supabaseConfigured } from '@/config/supabase'
import type { UserProfile } from '@/types/user'
import type { User } from '@supabase/supabase-js'

const DEV_PROFILE: UserProfile = {
  id: 'dev-user',
  displayName: 'Explorer',
  avatarUrl: null,
  onboardingCompleted: false,
  depthLevel: 2,
  totalSessions: 3,
  totalMessages: 42,
  subscriptionTier: 'premium',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

interface AuthState {
  user: User | null
  profile: UserProfile | null
  isLoading: boolean
  isAuthenticated: boolean
  initialize: () => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, displayName?: string) => Promise<void>
  signOut: () => Promise<void>
  fetchProfile: () => Promise<void>
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isLoading: true,
  isAuthenticated: false,

  initialize: async () => {
    // Dev mode: skip auth when Supabase isn't configured
    if (!supabaseConfigured) {
      console.warn('Running in dev mode — using mock auth')
      set({
        user: { id: 'dev-user', email: 'dev@fractal.app' } as User,
        profile: DEV_PROFILE,
        isAuthenticated: true,
        isLoading: false,
      })
      return
    }

    try {
      const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000))
      const authPromise = supabase.auth.getSession().then(({ data }) => data.session)
      const session = await Promise.race([authPromise, timeout])

      if (session?.user) {
        set({ user: session.user, isAuthenticated: true })
        await get().fetchProfile()
      }
    } catch (error) {
      console.error('Auth initialization failed:', error)
    } finally {
      set({ isLoading: false })
    }

    try {
      supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          set({ user: session.user, isAuthenticated: true })
          await get().fetchProfile()
        } else if (event === 'SIGNED_OUT') {
          set({ user: null, profile: null, isAuthenticated: false })
        }
      })
    } catch {
      // Auth listener failed — no Supabase connection
    }
  },

  signIn: async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  },

  signUp: async (email, password, displayName) => {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) throw error
    if (data.user) {
      await supabase.from('profiles').insert({
        id: data.user.id,
        display_name: displayName || null,
      } as any)
    }
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  fetchProfile: async () => {
    const { user } = get()
    if (!user) return

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        // Profile doesn't exist yet, create it
        const { data: newProfile } = await supabase
          .from('profiles')
          .insert({ id: user.id } as any)
          .select()
          .single()
        if (newProfile) {
          set({ profile: mapProfile(newProfile) })
        }
      }
      return
    }

    set({ profile: mapProfile(data) })
  },

  updateProfile: async (updates) => {
    const { user, profile } = get()
    if (!user) return

    // Dev mode: just update local state
    if (!supabaseConfigured) {
      set({ profile: { ...profile!, ...updates } })
      return
    }

    const dbUpdates: Record<string, unknown> = {}
    if (updates.displayName !== undefined) dbUpdates.display_name = updates.displayName
    if (updates.onboardingCompleted !== undefined) dbUpdates.onboarding_completed = updates.onboardingCompleted
    if (updates.depthLevel !== undefined) dbUpdates.depth_level = updates.depthLevel
    if (updates.totalSessions !== undefined) dbUpdates.total_sessions = updates.totalSessions
    if (updates.totalMessages !== undefined) dbUpdates.total_messages = updates.totalMessages

    const { error } = await supabase
      .from('profiles')
      .update(dbUpdates as any)
      .eq('id', user.id)

    if (error) throw error
    set({ profile: { ...profile!, ...updates } })
  },
}))

function mapProfile(row: any): UserProfile {
  return {
    id: row.id,
    displayName: row.display_name ?? null,
    avatarUrl: row.avatar_url ?? null,
    onboardingCompleted: row.onboarding_completed ?? false,
    depthLevel: row.depth_level ?? 0,
    totalSessions: row.total_sessions ?? 0,
    totalMessages: row.total_messages ?? 0,
    subscriptionTier: row.subscription_tier ?? 'free',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}
