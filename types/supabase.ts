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
      comments: {
        Row: {
          created_at: string
          description: string
          id: number
          likes: number | null
          request_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description: string
          id?: number
          likes?: number | null
          request_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: number
          likes?: number | null
          request_id?: string
          user_id?: string
        }
        Relationships: []
      }
      requests: {
        Row: {
          anonymous: boolean | null
          category: string
          comment_ids: string[] | null
          created_at: string
          description: string
          id: string
          image: string | null
          priority: string
          title: string
          upvotes: number | null
          user_id: string
        }
        Insert: {
          anonymous?: boolean | null
          category: string
          comment_ids?: string[] | null
          created_at?: string
          description: string
          id?: string
          image?: string | null
          priority: string
          title: string
          upvotes?: number | null
          user_id: string
        }
        Update: {
          anonymous?: boolean | null
          category?: string
          comment_ids?: string[] | null
          created_at?: string
          description?: string
          id?: string
          image?: string | null
          priority?: string
          title?: string
          upvotes?: number | null
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          avatar_url: string | null
          full_name: string | null
          id: string
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          full_name?: string | null
          id: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "users_id_fkey"
            columns: ["id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
