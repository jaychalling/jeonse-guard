export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          free_trial_used: boolean
          credits: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          free_trial_used?: boolean
          credits?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          free_trial_used?: boolean
          credits?: number
          created_at?: string
          updated_at?: string
        }
      }
      analyses: {
        Row: {
          id: string
          user_id: string
          document_url: string
          risk_score: number
          score_breakdown: Json
          risk_factors: Json[]
          safety_factors: Json[]
          recommendations: Json[]
          raw_ai_response: Json | null
          is_free_trial: boolean
          status: 'processing' | 'completed' | 'failed'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          document_url: string
          risk_score: number
          score_breakdown: Json
          risk_factors?: Json[]
          safety_factors?: Json[]
          recommendations?: Json[]
          raw_ai_response?: Json | null
          is_free_trial?: boolean
          status?: 'processing' | 'completed' | 'failed'
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          document_url?: string
          risk_score?: number
          score_breakdown?: Json
          risk_factors?: Json[]
          safety_factors?: Json[]
          recommendations?: Json[]
          raw_ai_response?: Json | null
          is_free_trial?: boolean
          status?: 'processing' | 'completed' | 'failed'
          created_at?: string
        }
      }
      payments: {
        Row: {
          id: string
          user_id: string
          payment_key: string | null
          order_id: string
          amount: number
          package_type: 'single' | '3pack' | '10pack'
          credits_added: number
          status: 'pending' | 'success' | 'failed'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          payment_key?: string | null
          order_id: string
          amount: number
          package_type: 'single' | '3pack' | '10pack'
          credits_added: number
          status?: 'pending' | 'success' | 'failed'
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          payment_key?: string | null
          order_id?: string
          amount?: number
          package_type?: 'single' | '3pack' | '10pack'
          credits_added?: number
          status?: 'pending' | 'success' | 'failed'
          created_at?: string
        }
      }
      tts_audio: {
        Row: {
          id: string
          analysis_id: string
          audio_url: string
          created_at: string
        }
        Insert: {
          id?: string
          analysis_id: string
          audio_url: string
          created_at?: string
        }
        Update: {
          id?: string
          analysis_id?: string
          audio_url?: string
          created_at?: string
        }
      }
    }
  }
}
