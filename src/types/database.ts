export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          display_name: string | null
          avatar_url: string | null
          onboarding_completed: boolean
          depth_level: number
          total_sessions: number
          total_messages: number
          subscription_tier: 'free' | 'premium'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          display_name?: string | null
          avatar_url?: string | null
          onboarding_completed?: boolean
          depth_level?: number
          total_sessions?: number
          total_messages?: number
          subscription_tier?: 'free' | 'premium'
        }
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      sessions: {
        Row: {
          id: string
          user_id: string
          title: string | null
          depth_at_start: number
          depth_at_end: number | null
          topics: string[]
          status: 'active' | 'completed' | 'abandoned'
          insight_count: number
          created_at: string
          completed_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          title?: string | null
          depth_at_start: number
          topics?: string[]
          status?: 'active' | 'completed' | 'abandoned'
        }
        Update: Partial<Database['public']['Tables']['sessions']['Insert']>
      }
      messages: {
        Row: {
          id: string
          session_id: string
          role: 'user' | 'assistant' | 'system'
          content: string
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          role: 'user' | 'assistant' | 'system'
          content: string
          metadata?: Json
        }
        Update: Partial<Database['public']['Tables']['messages']['Insert']>
      }
      insights: {
        Row: {
          id: string
          user_id: string
          parent_id: string | null
          content: string
          category: 'value' | 'fear' | 'pattern' | 'contradiction' | 'shadow' | null
          depth: number
          confidence: number
          source_session_id: string | null
          source_message_id: string | null
          explored: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          parent_id?: string | null
          content: string
          category?: 'value' | 'fear' | 'pattern' | 'contradiction' | 'shadow' | null
          depth?: number
          confidence?: number
          source_session_id?: string | null
          source_message_id?: string | null
          explored?: boolean
        }
        Update: Partial<Database['public']['Tables']['insights']['Insert']>
      }
      contradictions: {
        Row: {
          id: string
          user_id: string
          insight_a_id: string
          insight_b_id: string
          description: string
          resolved: boolean
          source_session_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          insight_a_id: string
          insight_b_id: string
          description: string
          resolved?: boolean
          source_session_id?: string | null
        }
        Update: Partial<Database['public']['Tables']['contradictions']['Insert']>
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          status: 'active' | 'inactive' | 'past_due' | 'cancelled'
          current_period_end: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          status?: 'active' | 'inactive' | 'past_due' | 'cancelled'
        }
        Update: Partial<Database['public']['Tables']['subscriptions']['Insert']>
      }
    }
    Functions: {
      get_insight_tree: {
        Args: { p_user_id: string; p_root_id?: string | null }
        Returns: {
          id: string
          parent_id: string | null
          content: string
          category: string | null
          depth: number
          confidence: number
          explored: boolean
          children_count: number
        }[]
      }
    }
  }
}
