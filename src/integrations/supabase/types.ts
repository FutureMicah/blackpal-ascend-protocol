export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      academy_ads: {
        Row: {
          body: string | null
          created_at: string
          cta_label: string | null
          cta_url: string | null
          display_order: number
          id: string
          image_url: string | null
          is_active: boolean
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          title?: string
        }
        Relationships: []
      }
      academy_courses: {
        Row: {
          category: string | null
          cover_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          display_order: number
          duration_minutes: number | null
          id: string
          instructor_id: string | null
          instructor_name: string | null
          is_published: boolean
          level: string | null
          price_btax: number
          rules: string | null
          tags: string[] | null
          title: string
          updated_at: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          display_order?: number
          duration_minutes?: number | null
          id?: string
          instructor_id?: string | null
          instructor_name?: string | null
          is_published?: boolean
          level?: string | null
          price_btax?: number
          rules?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          xp_reward?: number
        }
        Update: {
          category?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          display_order?: number
          duration_minutes?: number | null
          id?: string
          instructor_id?: string | null
          instructor_name?: string | null
          is_published?: boolean
          level?: string | null
          price_btax?: number
          rules?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          xp_reward?: number
        }
        Relationships: []
      }
      academy_lessons: {
        Row: {
          body: string | null
          course_id: string | null
          created_at: string
          display_order: number
          duration_minutes: number | null
          id: string
          media_type: string | null
          media_url: string | null
          resource_url: string | null
          title: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          course_id?: string | null
          created_at?: string
          display_order?: number
          duration_minutes?: number | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          resource_url?: string | null
          title: string
          video_url?: string | null
        }
        Update: {
          body?: string | null
          course_id?: string | null
          created_at?: string
          display_order?: number
          duration_minutes?: number | null
          id?: string
          media_type?: string | null
          media_url?: string | null
          resource_url?: string | null
          title?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "academy_lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      academy_products: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          price_btax: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          price_btax: number
          status?: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          price_btax?: number
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      academy_settings: {
        Row: {
          btax_daily_transfer_cap: number
          btax_to_naira_rate: number
          btax_transfer_fee_percent: number
          gate_pass_usd: number
          operations_pool_balance: number
          p2p_min_transfer: number
          reward_pool_balance: number
          scholarship_pool_balance: number
          singleton: boolean
          updated_at: string
          usd_to_ngn_rate: number
        }
        ComputedFields: never
        Insert: {
          btax_daily_transfer_cap?: number
          btax_to_naira_rate?: number
          btax_transfer_fee_percent?: number
          gate_pass_usd?: number
          operations_pool_balance?: number
          p2p_min_transfer?: number
          reward_pool_balance?: number
          scholarship_pool_balance?: number
          singleton?: boolean
          updated_at?: string
          usd_to_ngn_rate?: number
        }
        Update: {
          btax_daily_transfer_cap?: number
          btax_to_naira_rate?: number
          btax_transfer_fee_percent?: number
          gate_pass_usd?: number
          operations_pool_balance?: number
          p2p_min_transfer?: number
          reward_pool_balance?: number
          scholarship_pool_balance?: number
          singleton?: boolean
          updated_at?: string
          usd_to_ngn_rate?: number
        }
        Relationships: []
      }
      account_requests: {
        Row: {
          admin_notes: string | null
          created_at: string
          id: string
          package_id: string | null
          rejection_reason: string | null
          requested_size_naira: number
          requested_tier: number
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string
          user_xp: number
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          package_id?: string | null
          rejection_reason?: string | null
          requested_size_naira: number
          requested_tier?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id: string
          user_xp?: number
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          id?: string
          package_id?: string | null
          rejection_reason?: string | null
          requested_size_naira?: number
          requested_tier?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
          user_xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "account_requests_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "xp_tier_config"
            referencedColumns: ["id"]
          },
        ]
      }
      achievement_auctions: {
        Row: {
          achievement_id: string
          auction_end_date: string
          buyout_price: number | null
          created_at: string
          current_bid: number
          id: string
          seller_id: string
          starting_bid: number
          status: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          auction_end_date: string
          buyout_price?: number | null
          created_at?: string
          current_bid: number
          id?: string
          seller_id: string
          starting_bid: number
          status?: string
          winner_id?: string | null
        }
        Update: {
          achievement_id?: string
          auction_end_date?: string
          buyout_price?: number | null
          created_at?: string
          current_bid?: number
          id?: string
          seller_id?: string
          starting_bid?: number
          status?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "achievement_auctions_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "achievement_auctions_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      achievement_challenges: {
        Row: {
          challenge_description: string
          challenge_icon: string | null
          challenge_name: string
          challenge_type: string
          created_at: string
          currency_reward: number | null
          end_date: string
          id: string
          is_active: boolean | null
          objective_target: number
          objective_type: string
          reward_achievement_id: string | null
          start_date: string
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          challenge_description: string
          challenge_icon?: string | null
          challenge_name: string
          challenge_type?: string
          created_at?: string
          currency_reward?: number | null
          end_date: string
          id?: string
          is_active?: boolean | null
          objective_target: number
          objective_type: string
          reward_achievement_id?: string | null
          start_date: string
          xp_reward?: number | null
        }
        Update: {
          challenge_description?: string
          challenge_icon?: string | null
          challenge_name?: string
          challenge_type?: string
          created_at?: string
          currency_reward?: number | null
          end_date?: string
          id?: string
          is_active?: boolean | null
          objective_target?: number
          objective_type?: string
          reward_achievement_id?: string | null
          start_date?: string
          xp_reward?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "achievement_challenges_reward_achievement_id_fkey"
            columns: ["reward_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "achievement_challenges_reward_achievement_id_fkey"
            columns: ["reward_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      achievement_combos: {
        Row: {
          bonus_currency: number | null
          bonus_xp: number | null
          combo_badge_icon: string | null
          combo_description: string
          combo_name: string
          combo_rarity: string | null
          created_at: string
          id: string
          is_secret: boolean | null
          required_achievement_ids: string[]
          xp_multiplier: number | null
        }
        ComputedFields: never
        Insert: {
          bonus_currency?: number | null
          bonus_xp?: number | null
          combo_badge_icon?: string | null
          combo_description: string
          combo_name: string
          combo_rarity?: string | null
          created_at?: string
          id?: string
          is_secret?: boolean | null
          required_achievement_ids: string[]
          xp_multiplier?: number | null
        }
        Update: {
          bonus_currency?: number | null
          bonus_xp?: number | null
          combo_badge_icon?: string | null
          combo_description?: string
          combo_name?: string
          combo_rarity?: string | null
          created_at?: string
          id?: string
          is_secret?: boolean | null
          required_achievement_ids?: string[]
          xp_multiplier?: number | null
        }
        Relationships: []
      }
      achievement_evolution_paths: {
        Row: {
          base_achievement_id: string
          created_at: string
          evolved_achievement_id: string
          id: string
          required_materials: Json | null
          required_usage_count: number | null
          xp_cost: number | null
        }
        ComputedFields: never
        Insert: {
          base_achievement_id: string
          created_at?: string
          evolved_achievement_id: string
          id?: string
          required_materials?: Json | null
          required_usage_count?: number | null
          xp_cost?: number | null
        }
        Update: {
          base_achievement_id?: string
          created_at?: string
          evolved_achievement_id?: string
          id?: string
          required_materials?: Json | null
          required_usage_count?: number | null
          xp_cost?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "achievement_evolution_paths_base_achievement_id_fkey"
            columns: ["base_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "achievement_evolution_paths_base_achievement_id_fkey"
            columns: ["base_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "achievement_evolution_paths_evolved_achievement_id_fkey"
            columns: ["evolved_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "achievement_evolution_paths_evolved_achievement_id_fkey"
            columns: ["evolved_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      achievement_guilds: {
        Row: {
          created_at: string
          founder_id: string
          guild_description: string | null
          guild_icon: string | null
          guild_name: string
          id: string
          is_public: boolean | null
          member_count: number | null
          total_guild_xp: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          founder_id: string
          guild_description?: string | null
          guild_icon?: string | null
          guild_name: string
          id?: string
          is_public?: boolean | null
          member_count?: number | null
          total_guild_xp?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          founder_id?: string
          guild_description?: string | null
          guild_icon?: string | null
          guild_name?: string
          id?: string
          is_public?: boolean | null
          member_count?: number | null
          total_guild_xp?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      achievement_lore: {
        Row: {
          achievement_id: string
          chapter_number: number
          created_at: string
          id: string
          lore_content: string
          lore_title: string
          unlock_requirements: Json | null
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          chapter_number?: number
          created_at?: string
          id?: string
          lore_content: string
          lore_title: string
          unlock_requirements?: Json | null
        }
        Update: {
          achievement_id?: string
          chapter_number?: number
          created_at?: string
          id?: string
          lore_content?: string
          lore_title?: string
          unlock_requirements?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "achievement_lore_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "achievement_lore_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      achievement_materials: {
        Row: {
          created_at: string
          icon: string
          id: string
          material_description: string | null
          material_name: string
          rarity: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string
          id?: string
          material_description?: string | null
          material_name: string
          rarity?: string
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          material_description?: string | null
          material_name?: string
          rarity?: string
        }
        Relationships: []
      }
      achievement_milestones: {
        Row: {
          created_at: string
          id: string
          milestone_description: string
          milestone_name: string
          milestone_tier: number
          required_achievements: number
          required_category: string | null
          required_xp: number | null
          reward_avatar_url: string | null
          reward_currency: number | null
          reward_profile_badge: string | null
          reward_title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          milestone_description: string
          milestone_name: string
          milestone_tier?: number
          required_achievements: number
          required_category?: string | null
          required_xp?: number | null
          reward_avatar_url?: string | null
          reward_currency?: number | null
          reward_profile_badge?: string | null
          reward_title?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          milestone_description?: string
          milestone_name?: string
          milestone_tier?: number
          required_achievements?: number
          required_category?: string | null
          required_xp?: number | null
          reward_avatar_url?: string | null
          reward_currency?: number | null
          reward_profile_badge?: string | null
          reward_title?: string | null
        }
        Relationships: []
      }
      achievement_nfts: {
        Row: {
          achievement_id: string
          blockchain: string | null
          contract_address: string | null
          created_at: string
          id: string
          image_uri: string | null
          metadata_uri: string | null
          mint_status: string | null
          mint_transaction_hash: string | null
          minted_at: string | null
          token_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          blockchain?: string | null
          contract_address?: string | null
          created_at?: string
          id?: string
          image_uri?: string | null
          metadata_uri?: string | null
          mint_status?: string | null
          mint_transaction_hash?: string | null
          minted_at?: string | null
          token_id?: string | null
          user_id: string
        }
        Update: {
          achievement_id?: string
          blockchain?: string | null
          contract_address?: string | null
          created_at?: string
          id?: string
          image_uri?: string | null
          metadata_uri?: string | null
          mint_status?: string | null
          mint_transaction_hash?: string | null
          minted_at?: string | null
          token_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      achievement_seasons: {
        Row: {
          created_at: string
          description: string | null
          end_date: string
          id: string
          is_active: boolean | null
          season_name: string
          season_number: number
          start_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          end_date: string
          id?: string
          is_active?: boolean | null
          season_name: string
          season_number: number
          start_date: string
        }
        Update: {
          created_at?: string
          description?: string | null
          end_date?: string
          id?: string
          is_active?: boolean | null
          season_name?: string
          season_number?: number
          start_date?: string
        }
        Relationships: []
      }
      achievement_trades: {
        Row: {
          achievement_id: string
          completed_at: string | null
          created_at: string
          from_user_id: string
          id: string
          message: string | null
          status: string
          to_user_id: string
          trade_type: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          completed_at?: string | null
          created_at?: string
          from_user_id: string
          id?: string
          message?: string | null
          status?: string
          to_user_id: string
          trade_type: string
        }
        Update: {
          achievement_id?: string
          completed_at?: string | null
          created_at?: string
          from_user_id?: string
          id?: string
          message?: string | null
          status?: string
          to_user_id?: string
          trade_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "achievement_trades_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "achievement_trades_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      achievements: {
        Row: {
          badge_asset: string | null
          category: string
          cinematic_id: string | null
          code: string
          created_at: string | null
          description: string
          icon: string
          id: string
          is_hidden: boolean | null
          name: string
          rarity: string
          unlock_condition: NonNullable<Json>
          updated_at: string | null
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          badge_asset?: string | null
          category: string
          cinematic_id?: string | null
          code: string
          created_at?: string | null
          description: string
          icon: string
          id?: string
          is_hidden?: boolean | null
          name: string
          rarity?: string
          unlock_condition: NonNullable<Json>
          updated_at?: string | null
          xp_reward?: number | null
        }
        Update: {
          badge_asset?: string | null
          category?: string
          cinematic_id?: string | null
          code?: string
          created_at?: string | null
          description?: string
          icon?: string
          id?: string
          is_hidden?: boolean | null
          name?: string
          rarity?: string
          unlock_condition?: NonNullable<Json>
          updated_at?: string | null
          xp_reward?: number | null
        }
        Relationships: []
      }
      admin_alerts: {
        Row: {
          acknowledged: boolean
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_type: string
          created_at: string
          id: string
          message: string
          metadata: Json | null
          reference: string | null
          severity: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type: string
          created_at?: string
          id?: string
          message: string
          metadata?: Json | null
          reference?: string | null
          severity?: string
          user_id?: string | null
        }
        Update: {
          acknowledged?: boolean
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          created_at?: string
          id?: string
          message?: string
          metadata?: Json | null
          reference?: string | null
          severity?: string
          user_id?: string | null
        }
        Relationships: []
      }
      admin_broadcasts: {
        Row: {
          admin_id: string
          content: string
          created_at: string
          id: string
          media_type: string | null
          media_url: string | null
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          content: string
          created_at?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
        }
        Update: {
          admin_id?: string
          content?: string
          created_at?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
        }
        Relationships: []
      }
      admin_pins: {
        Row: {
          pin_hash: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          pin_hash: string
          updated_at?: string
          user_id: string
        }
        Update: {
          pin_hash?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_signup_requests: {
        Row: {
          created_at: string
          display_name: string | null
          email: string
          face_photo_path: string
          id: string
          pin_hash: string
          requested_role: string
          review_note: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email: string
          face_photo_path: string
          id?: string
          pin_hash: string
          requested_role?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string
          face_photo_path?: string
          id?: string
          pin_hash?: string
          requested_role?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_staff: {
        Row: {
          assigned_by: string | null
          created_at: string | null
          department: string
          id: string
          is_active: boolean | null
          permissions: Json | null
          title: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string | null
          department?: string
          id?: string
          is_active?: boolean | null
          permissions?: Json | null
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string | null
          department?: string
          id?: string
          is_active?: boolean | null
          permissions?: Json | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          metadata: Json | null
          role: string
          session_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role: string
          session_id?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
          session_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_chat_sessions: {
        Row: {
          created_at: string
          id: string
          is_active: boolean | null
          session_type: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          session_type?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean | null
          session_type?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      app_announcement_dismissals: {
        Row: {
          announcement_id: string
          dismissed_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          announcement_id: string
          dismissed_at?: string
          user_id: string
        }
        Update: {
          announcement_id?: string
          dismissed_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_announcement_dismissals_announcement_id_fkey"
            columns: ["announcement_id"]
            isOneToOne: false
            referencedRelation: "app_announcements"
            referencedColumns: ["id"]
          },
        ]
      }
      app_announcements: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          ends_at: string | null
          id: string
          is_active: boolean
          level: string
          link_label: string | null
          link_url: string | null
          starts_at: string
          target_roles: Database["public"]["Enums"]["app_role"][]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          level?: string
          link_label?: string | null
          link_url?: string | null
          starts_at?: string
          target_roles?: Database["public"]["Enums"]["app_role"][]
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          level?: string
          link_label?: string | null
          link_url?: string | null
          starts_at?: string
          target_roles?: Database["public"]["Enums"]["app_role"][]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          created_at: string | null
          id: string
          setting_key: string
          setting_value: Json | null
          updated_at: string | null
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          setting_key: string
          setting_value?: Json | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          setting_key?: string
          setting_value?: Json | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      auction_bids: {
        Row: {
          auction_id: string
          bid_amount: number
          bidder_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          auction_id: string
          bid_amount: number
          bidder_id: string
          created_at?: string
          id?: string
        }
        Update: {
          auction_id?: string
          bid_amount?: number
          bidder_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auction_bids_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "achievement_auctions"
            referencedColumns: ["id"]
          },
        ]
      }
      badge_presets: {
        Row: {
          achievement_ids: string[]
          created_at: string
          id: string
          is_active: boolean | null
          preset_name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_ids: string[]
          created_at?: string
          id?: string
          is_active?: boolean | null
          preset_name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          achievement_ids?: string[]
          created_at?: string
          id?: string
          is_active?: boolean | null
          preset_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      battle_pass_rewards: {
        Row: {
          battle_pass_id: string | null
          created_at: string
          id: string
          is_premium: boolean | null
          level_required: number
          reward_description: string | null
          reward_icon: string | null
          reward_name: string
          reward_type: string
          reward_value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          battle_pass_id?: string | null
          created_at?: string
          id?: string
          is_premium?: boolean | null
          level_required: number
          reward_description?: string | null
          reward_icon?: string | null
          reward_name: string
          reward_type: string
          reward_value: NonNullable<Json>
        }
        Update: {
          battle_pass_id?: string | null
          created_at?: string
          id?: string
          is_premium?: boolean | null
          level_required?: number
          reward_description?: string | null
          reward_icon?: string | null
          reward_name?: string
          reward_type?: string
          reward_value?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "battle_pass_rewards_battle_pass_id_fkey"
            columns: ["battle_pass_id"]
            isOneToOne: false
            referencedRelation: "battle_passes"
            referencedColumns: ["id"]
          },
        ]
      }
      battle_passes: {
        Row: {
          banner_image: string | null
          created_at: string
          description: string | null
          end_date: string
          id: string
          is_active: boolean | null
          max_level: number | null
          premium_price: number | null
          season_name: string
          season_number: number
          start_date: string
          theme_color: string | null
        }
        ComputedFields: never
        Insert: {
          banner_image?: string | null
          created_at?: string
          description?: string | null
          end_date: string
          id?: string
          is_active?: boolean | null
          max_level?: number | null
          premium_price?: number | null
          season_name: string
          season_number: number
          start_date: string
          theme_color?: string | null
        }
        Update: {
          banner_image?: string | null
          created_at?: string
          description?: string | null
          end_date?: string
          id?: string
          is_active?: boolean | null
          max_level?: number | null
          premium_price?: number | null
          season_name?: string
          season_number?: number
          start_date?: string
          theme_color?: string | null
        }
        Relationships: []
      }
      btax_rules_audit: {
        Row: {
          changed_at: string
          changed_by: string | null
          entity_id: string | null
          entity_label: string | null
          field: string
          id: string
          new_value: string | null
          old_value: string | null
          reason: string | null
          rolled_back_from: string | null
          scope: string
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          entity_id?: string | null
          entity_label?: string | null
          field: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          reason?: string | null
          rolled_back_from?: string | null
          scope: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          entity_id?: string | null
          entity_label?: string | null
          field?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          reason?: string | null
          rolled_back_from?: string | null
          scope?: string
        }
        Relationships: [
          {
            foreignKeyName: "btax_rules_audit_rolled_back_from_fkey"
            columns: ["rolled_back_from"]
            isOneToOne: false
            referencedRelation: "btax_rules_audit"
            referencedColumns: ["id"]
          },
        ]
      }
      certificates: {
        Row: {
          certificate_hash: string | null
          certificate_name: string
          certificate_type: string
          course_id: string | null
          id: string
          is_verified: boolean | null
          issued_at: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          certificate_hash?: string | null
          certificate_name: string
          certificate_type: string
          course_id?: string | null
          id?: string
          is_verified?: boolean | null
          issued_at?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          certificate_hash?: string | null
          certificate_name?: string
          certificate_type?: string
          course_id?: string | null
          id?: string
          is_verified?: boolean | null
          issued_at?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      class_analytics_alert_config: {
        Row: {
          debounce_minutes: number
          email_enabled: boolean
          email_recipients: string[]
          error_threshold: number
          id: boolean
          min_loads: number
          retry_threshold: number
          slack_enabled: boolean
          slack_webhook_url: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          debounce_minutes?: number
          email_enabled?: boolean
          email_recipients?: string[]
          error_threshold?: number
          id?: boolean
          min_loads?: number
          retry_threshold?: number
          slack_enabled?: boolean
          slack_webhook_url?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          debounce_minutes?: number
          email_enabled?: boolean
          email_recipients?: string[]
          error_threshold?: number
          id?: boolean
          min_loads?: number
          retry_threshold?: number
          slack_enabled?: boolean
          slack_webhook_url?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      class_analytics_alert_overrides: {
        Row: {
          breakpoint: string | null
          debounce_minutes: number | null
          enabled: boolean
          error_threshold: number | null
          id: string
          min_loads: number | null
          orientation: string | null
          retry_threshold: number | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          breakpoint?: string | null
          debounce_minutes?: number | null
          enabled?: boolean
          error_threshold?: number | null
          id?: string
          min_loads?: number | null
          orientation?: string | null
          retry_threshold?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          breakpoint?: string | null
          debounce_minutes?: number | null
          enabled?: boolean
          error_threshold?: number | null
          id?: string
          min_loads?: number | null
          orientation?: string | null
          retry_threshold?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      class_analytics_alerts_sent: {
        Row: {
          attempted_channels: string[]
          breakpoint: string | null
          channels: string[]
          errors: NonNullable<Json>
          id: string
          kind: string
          loads: number | null
          orientation: string | null
          rate: number | null
          sent_at: string
          signature: string
          status: string
        }
        ComputedFields: never
        Insert: {
          attempted_channels?: string[]
          breakpoint?: string | null
          channels?: string[]
          errors?: NonNullable<Json>
          id?: string
          kind: string
          loads?: number | null
          orientation?: string | null
          rate?: number | null
          sent_at?: string
          signature: string
          status?: string
        }
        Update: {
          attempted_channels?: string[]
          breakpoint?: string | null
          channels?: string[]
          errors?: NonNullable<Json>
          id?: string
          kind?: string
          loads?: number | null
          orientation?: string | null
          rate?: number | null
          sent_at?: string
          signature?: string
          status?: string
        }
        Relationships: []
      }
      class_analytics_events: {
        Row: {
          breakpoint: string | null
          course_id: string | null
          created_at: string
          duration_ms: number | null
          event_type: string
          id: string
          meta: Json | null
          orientation: string | null
          retry_count: number | null
          session_id: string | null
          user_agent: string | null
          user_id: string | null
          viewport_height: number | null
          viewport_width: number | null
        }
        ComputedFields: never
        Insert: {
          breakpoint?: string | null
          course_id?: string | null
          created_at?: string
          duration_ms?: number | null
          event_type: string
          id?: string
          meta?: Json | null
          orientation?: string | null
          retry_count?: number | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          viewport_height?: number | null
          viewport_width?: number | null
        }
        Update: {
          breakpoint?: string | null
          course_id?: string | null
          created_at?: string
          duration_ms?: number | null
          event_type?: string
          id?: string
          meta?: Json | null
          orientation?: string | null
          retry_count?: number | null
          session_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          viewport_height?: number | null
          viewport_width?: number | null
        }
        Relationships: []
      }
      class_analytics_settings: {
        Row: {
          id: boolean
          retention_days: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          retention_days?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: boolean
          retention_days?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      class_chat_announcements: {
        Row: {
          course_id: string
          created_at: string
          created_by: string | null
          id: string
          message: string
          send_at: string
          sent_at: string | null
          session_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          message: string
          send_at?: string
          sent_at?: string | null
          session_id?: string | null
          title: string
        }
        Update: {
          course_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          message?: string
          send_at?: string
          sent_at?: string | null
          session_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_chat_announcements_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_chat_announcements_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "class_live_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      class_chat_messages: {
        Row: {
          content: string | null
          course_id: string
          created_at: string
          deleted_at: string | null
          duration_seconds: number | null
          id: string
          is_pinned: boolean
          media_type: string | null
          media_url: string | null
          message_type: string
          reactions: NonNullable<Json>
          reply_to: string | null
          sender_id: string
          session_id: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          course_id: string
          created_at?: string
          deleted_at?: string | null
          duration_seconds?: number | null
          id?: string
          is_pinned?: boolean
          media_type?: string | null
          media_url?: string | null
          message_type?: string
          reactions?: NonNullable<Json>
          reply_to?: string | null
          sender_id: string
          session_id?: string | null
        }
        Update: {
          content?: string | null
          course_id?: string
          created_at?: string
          deleted_at?: string | null
          duration_seconds?: number | null
          id?: string
          is_pinned?: boolean
          media_type?: string | null
          media_url?: string | null
          message_type?: string
          reactions?: NonNullable<Json>
          reply_to?: string | null
          sender_id?: string
          session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "class_chat_messages_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_chat_messages_reply_to_fkey"
            columns: ["reply_to"]
            isOneToOne: false
            referencedRelation: "class_chat_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "class_live_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      class_chat_roles: {
        Row: {
          assigned_by: string | null
          course_id: string
          created_at: string
          id: string
          role: Database["public"]["Enums"]["class_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          course_id: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["class_role"]
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          course_id?: string
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["class_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_chat_roles_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      class_enrollments: {
        Row: {
          completed_at: string | null
          course_id: string
          enrolled_at: string
          id: string
          paid_btax: number
          progress_percent: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          course_id: string
          enrolled_at?: string
          id?: string
          paid_btax?: number
          progress_percent?: number
          user_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string
          enrolled_at?: string
          id?: string
          paid_btax?: number
          progress_percent?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      class_lesson_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          course_id: string
          id: string
          lesson_id: string
          user_id: string
          watch_seconds: number
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          course_id: string
          id?: string
          lesson_id: string
          user_id: string
          watch_seconds?: number
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          course_id?: string
          id?: string
          lesson_id?: string
          user_id?: string
          watch_seconds?: number
        }
        Relationships: [
          {
            foreignKeyName: "class_lesson_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "academy_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      class_live_sessions: {
        Row: {
          attendees_count: number
          course_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          ends_at: string | null
          host_name: string | null
          id: string
          is_live: boolean
          provider: Database["public"]["Enums"]["live_session_provider"]
          replay_url: string | null
          room_name: string | null
          starts_at: string
          stream_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attendees_count?: number
          course_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          host_name?: string | null
          id?: string
          is_live?: boolean
          provider?: Database["public"]["Enums"]["live_session_provider"]
          replay_url?: string | null
          room_name?: string | null
          starts_at: string
          stream_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          attendees_count?: number
          course_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string | null
          host_name?: string | null
          id?: string
          is_live?: boolean
          provider?: Database["public"]["Enums"]["live_session_provider"]
          replay_url?: string | null
          room_name?: string | null
          starts_at?: string
          stream_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_live_sessions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      class_session_attendance: {
        Row: {
          id: string
          joined_at: string
          session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          session_id: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          session_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_session_attendance_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "class_live_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      collectibles: {
        Row: {
          created_at: string
          current_supply: number | null
          description: string | null
          id: string
          image_url: string | null
          max_supply: number | null
          metadata: Json | null
          name: string
          rarity: string
          tier: string
          token_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_supply?: number | null
          description?: string | null
          id?: string
          image_url?: string | null
          max_supply?: number | null
          metadata?: Json | null
          name: string
          rarity?: string
          tier?: string
          token_id?: string | null
        }
        Update: {
          created_at?: string
          current_supply?: number | null
          description?: string | null
          id?: string
          image_url?: string | null
          max_supply?: number | null
          metadata?: Json | null
          name?: string
          rarity?: string
          tier?: string
          token_id?: string | null
        }
        Relationships: []
      }
      competition_participants: {
        Row: {
          competition_id: string
          current_balance: number
          id: string
          joined_at: string
          pnl_percentage: number | null
          rank: number | null
          starting_balance: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          competition_id: string
          current_balance?: number
          id?: string
          joined_at?: string
          pnl_percentage?: number | null
          rank?: number | null
          starting_balance?: number
          user_id: string
        }
        Update: {
          competition_id?: string
          current_balance?: number
          id?: string
          joined_at?: string
          pnl_percentage?: number | null
          rank?: number | null
          starting_balance?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "competition_participants_competition_id_fkey"
            columns: ["competition_id"]
            isOneToOne: false
            referencedRelation: "trading_competitions"
            referencedColumns: ["id"]
          },
        ]
      }
      contest_entries: {
        Row: {
          active_days: number
          contest_id: string
          created_at: string
          drawdown_pct: number
          id: string
          joined_at: string
          profit_pct: number
          rank: number | null
          score: number
          status: string
          trades_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_days?: number
          contest_id: string
          created_at?: string
          drawdown_pct?: number
          id?: string
          joined_at?: string
          profit_pct?: number
          rank?: number | null
          score?: number
          status?: string
          trades_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          active_days?: number
          contest_id?: string
          created_at?: string
          drawdown_pct?: number
          id?: string
          joined_at?: string
          profit_pct?: number
          rank?: number | null
          score?: number
          status?: string
          trades_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contest_entries_contest_id_fkey"
            columns: ["contest_id"]
            isOneToOne: false
            referencedRelation: "contests"
            referencedColumns: ["id"]
          },
        ]
      }
      contest_recompute_log: {
        Row: {
          change_kind: string
          contest_id: string
          created_at: string
          entry_id: string
          id: string
          new_drawdown_pct: number | null
          new_profit_pct: number | null
          new_rank: number | null
          new_score: number | null
          new_status: string | null
          old_drawdown_pct: number | null
          old_profit_pct: number | null
          old_rank: number | null
          old_score: number | null
          old_status: string | null
          run_id: string | null
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          change_kind?: string
          contest_id: string
          created_at?: string
          entry_id: string
          id?: string
          new_drawdown_pct?: number | null
          new_profit_pct?: number | null
          new_rank?: number | null
          new_score?: number | null
          new_status?: string | null
          old_drawdown_pct?: number | null
          old_profit_pct?: number | null
          old_rank?: number | null
          old_score?: number | null
          old_status?: string | null
          run_id?: string | null
          source?: string
          user_id: string
        }
        Update: {
          change_kind?: string
          contest_id?: string
          created_at?: string
          entry_id?: string
          id?: string
          new_drawdown_pct?: number | null
          new_profit_pct?: number | null
          new_rank?: number | null
          new_score?: number | null
          new_status?: string | null
          old_drawdown_pct?: number | null
          old_profit_pct?: number | null
          old_rank?: number | null
          old_score?: number | null
          old_status?: string | null
          run_id?: string | null
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contest_recompute_log_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "contest_recompute_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      contest_recompute_runs: {
        Row: {
          contest_id: string | null
          created_at: string
          duration_ms: number | null
          entries_changed: number
          entries_total: number
          finished_at: string | null
          id: string
          source: string
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          contest_id?: string | null
          created_at?: string
          duration_ms?: number | null
          entries_changed?: number
          entries_total?: number
          finished_at?: string | null
          id?: string
          source?: string
          started_at?: string
          status?: string
        }
        Update: {
          contest_id?: string | null
          created_at?: string
          duration_ms?: number | null
          entries_changed?: number
          entries_total?: number
          finished_at?: string | null
          id?: string
          source?: string
          started_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "contest_recompute_runs_contest_id_fkey"
            columns: ["contest_id"]
            isOneToOne: false
            referencedRelation: "contests"
            referencedColumns: ["id"]
          },
        ]
      }
      contest_reminder_prefs: {
        Row: {
          created_at: string
          email_enabled: boolean
          ending_soon_minutes: number
          id: string
          in_app_enabled: boolean
          score_updates: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_enabled?: boolean
          ending_soon_minutes?: number
          id?: string
          in_app_enabled?: boolean
          score_updates?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_enabled?: boolean
          ending_soon_minutes?: number
          id?: string
          in_app_enabled?: boolean
          score_updates?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      contests: {
        Row: {
          cover_url: string | null
          created_at: string
          description: string | null
          ends_at: string | null
          entry_price_usd: number
          fail_rate_pct: number
          id: string
          is_active: boolean
          max_drawdown_pct: number
          min_active_days: number
          min_trades: number
          prize_btax: number
          rules: string | null
          starts_at: string | null
          target_profit_pct: number
          title: string
        }
        ComputedFields: never
        Insert: {
          cover_url?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string | null
          entry_price_usd?: number
          fail_rate_pct?: number
          id?: string
          is_active?: boolean
          max_drawdown_pct?: number
          min_active_days?: number
          min_trades?: number
          prize_btax?: number
          rules?: string | null
          starts_at?: string | null
          target_profit_pct?: number
          title: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          description?: string | null
          ends_at?: string | null
          entry_price_usd?: number
          fail_rate_pct?: number
          id?: string
          is_active?: boolean
          max_drawdown_pct?: number
          min_active_days?: number
          min_trades?: number
          prize_btax?: number
          rules?: string | null
          starts_at?: string | null
          target_profit_pct?: number
          title?: string
        }
        Relationships: []
      }
      copy_trading_follows: {
        Row: {
          allocation_percent: number
          created_at: string
          follower_id: string
          id: string
          is_active: boolean
          leader_id: string
          max_risk_per_trade: number
          total_copied_trades: number
          total_pnl: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allocation_percent?: number
          created_at?: string
          follower_id: string
          id?: string
          is_active?: boolean
          leader_id: string
          max_risk_per_trade?: number
          total_copied_trades?: number
          total_pnl?: number
          updated_at?: string
        }
        Update: {
          allocation_percent?: number
          created_at?: string
          follower_id?: string
          id?: string
          is_active?: boolean
          leader_id?: string
          max_risk_per_trade?: number
          total_copied_trades?: number
          total_pnl?: number
          updated_at?: string
        }
        Relationships: []
      }
      copy_trading_positions: {
        Row: {
          closed_at: string | null
          entry_price: number
          exit_price: number | null
          follow_id: string
          follower_id: string
          id: string
          leader_id: string
          lot_size: number
          opened_at: string
          pnl: number | null
          side: string
          sl: number | null
          status: string
          symbol: string
          tp: number | null
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          entry_price: number
          exit_price?: number | null
          follow_id: string
          follower_id: string
          id?: string
          leader_id: string
          lot_size: number
          opened_at?: string
          pnl?: number | null
          side: string
          sl?: number | null
          status?: string
          symbol: string
          tp?: number | null
        }
        Update: {
          closed_at?: string | null
          entry_price?: number
          exit_price?: number | null
          follow_id?: string
          follower_id?: string
          id?: string
          leader_id?: string
          lot_size?: number
          opened_at?: string
          pnl?: number | null
          side?: string
          sl?: number | null
          status?: string
          symbol?: string
          tp?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "copy_trading_positions_follow_id_fkey"
            columns: ["follow_id"]
            isOneToOne: false
            referencedRelation: "copy_trading_follows"
            referencedColumns: ["id"]
          },
        ]
      }
      crafted_achievements: {
        Row: {
          achievement_id: string
          crafted_at: string
          id: string
          recipe_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          crafted_at?: string
          id?: string
          recipe_id: string
          user_id: string
        }
        Update: {
          achievement_id?: string
          crafted_at?: string
          id?: string
          recipe_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crafted_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crafted_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crafted_achievements_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "crafting_recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      crafting_recipes: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          recipe_name: string
          required_achievement_ids: string[]
          result_achievement_id: string
          xp_cost: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          recipe_name: string
          required_achievement_ids: string[]
          result_achievement_id: string
          xp_cost?: number | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          recipe_name?: string
          required_achievement_ids?: string[]
          result_achievement_id?: string
          xp_cost?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "crafting_recipes_result_achievement_id_fkey"
            columns: ["result_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crafting_recipes_result_achievement_id_fkey"
            columns: ["result_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_lottery_spins: {
        Row: {
          created_at: string
          id: string
          last_spin_date: string
          spins_remaining: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_spin_date: string
          spins_remaining?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_spin_date?: string
          spins_remaining?: number | null
          user_id?: string
        }
        Relationships: []
      }
      friend_activities: {
        Row: {
          activity_data: Json | null
          activity_type: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_data?: Json | null
          activity_type: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          activity_data?: Json | null
          activity_type?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      friend_connections: {
        Row: {
          created_at: string
          friend_id: string
          id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          friend_id: string
          id?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          friend_id?: string
          id?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      group_chat_members: {
        Row: {
          group_id: string
          id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          group_id: string
          id?: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_chat_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "group_chats"
            referencedColumns: ["id"]
          },
        ]
      }
      group_chats: {
        Row: {
          avatar_url: string | null
          created_at: string
          created_by: string
          description: string | null
          id: string
          is_public: boolean | null
          name: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          is_public?: boolean | null
          name: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          is_public?: boolean | null
          name?: string
        }
        Relationships: []
      }
      group_messages: {
        Row: {
          content: string
          created_at: string
          group_id: string
          id: string
          media_type: string | null
          media_url: string | null
          reply_to_id: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          group_id: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          reply_to_id?: string | null
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          group_id?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          reply_to_id?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_messages_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "group_chats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "group_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_boss_battles: {
        Row: {
          boss_description: string | null
          boss_hp: number
          boss_image: string | null
          boss_name: string
          created_at: string
          current_hp: number
          end_date: string
          id: string
          is_active: boolean | null
          reward_achievement_id: string | null
          start_date: string
        }
        ComputedFields: never
        Insert: {
          boss_description?: string | null
          boss_hp?: number
          boss_image?: string | null
          boss_name: string
          created_at?: string
          current_hp?: number
          end_date: string
          id?: string
          is_active?: boolean | null
          reward_achievement_id?: string | null
          start_date: string
        }
        Update: {
          boss_description?: string | null
          boss_hp?: number
          boss_image?: string | null
          boss_name?: string
          created_at?: string
          current_hp?: number
          end_date?: string
          id?: string
          is_active?: boolean | null
          reward_achievement_id?: string | null
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_boss_battles_reward_achievement_id_fkey"
            columns: ["reward_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_boss_battles_reward_achievement_id_fkey"
            columns: ["reward_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_boss_participation: {
        Row: {
          boss_battle_id: string
          created_at: string
          damage_dealt: number | null
          guild_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          boss_battle_id: string
          created_at?: string
          damage_dealt?: number | null
          guild_id: string
          id?: string
        }
        Update: {
          boss_battle_id?: string
          created_at?: string
          damage_dealt?: number | null
          guild_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_boss_participation_boss_battle_id_fkey"
            columns: ["boss_battle_id"]
            isOneToOne: false
            referencedRelation: "guild_boss_battles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_boss_participation_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "achievement_guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_challenges: {
        Row: {
          challenge_name: string
          created_at: string
          current_xp: number | null
          guild_id: string
          id: string
          is_completed: boolean | null
          reward_description: string | null
          season_id: string | null
          target_xp: number
        }
        ComputedFields: never
        Insert: {
          challenge_name: string
          created_at?: string
          current_xp?: number | null
          guild_id: string
          id?: string
          is_completed?: boolean | null
          reward_description?: string | null
          season_id?: string | null
          target_xp: number
        }
        Update: {
          challenge_name?: string
          created_at?: string
          current_xp?: number | null
          guild_id?: string
          id?: string
          is_completed?: boolean | null
          reward_description?: string | null
          season_id?: string | null
          target_xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "guild_challenges_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "achievement_guilds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guild_challenges_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "achievement_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      guild_members: {
        Row: {
          contribution_xp: number | null
          guild_id: string
          id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contribution_xp?: number | null
          guild_id: string
          id?: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          contribution_xp?: number | null
          guild_id?: string
          id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guild_members_guild_id_fkey"
            columns: ["guild_id"]
            isOneToOne: false
            referencedRelation: "achievement_guilds"
            referencedColumns: ["id"]
          },
        ]
      }
      in_app_notifications: {
        Row: {
          action_url: string | null
          created_at: string
          icon: string | null
          id: string
          is_read: boolean | null
          message: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_url?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          title: string
          type?: string
          user_id: string
        }
        Update: {
          action_url?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      journal_trades: {
        Row: {
          chart_screenshot: string | null
          created_at: string
          entry_price: number
          entry_reason: string | null
          exit_price: number | null
          exit_reason: string | null
          id: string
          journal_id: string | null
          mistakes: string | null
          profit_loss: number | null
          quantity: number
          setup_type: string | null
          symbol: string
          timeframe: string | null
          trade_type: string
          user_id: string
          what_went_well: string | null
        }
        ComputedFields: never
        Insert: {
          chart_screenshot?: string | null
          created_at?: string
          entry_price: number
          entry_reason?: string | null
          exit_price?: number | null
          exit_reason?: string | null
          id?: string
          journal_id?: string | null
          mistakes?: string | null
          profit_loss?: number | null
          quantity: number
          setup_type?: string | null
          symbol: string
          timeframe?: string | null
          trade_type: string
          user_id: string
          what_went_well?: string | null
        }
        Update: {
          chart_screenshot?: string | null
          created_at?: string
          entry_price?: number
          entry_reason?: string | null
          exit_price?: number | null
          exit_reason?: string | null
          id?: string
          journal_id?: string | null
          mistakes?: string | null
          profit_loss?: number | null
          quantity?: number
          setup_type?: string | null
          symbol?: string
          timeframe?: string | null
          trade_type?: string
          user_id?: string
          what_went_well?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "journal_trades_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "trading_journal"
            referencedColumns: ["id"]
          },
        ]
      }
      kyc_submissions: {
        Row: {
          country: string | null
          created_at: string
          date_of_birth: string | null
          document_path: string
          document_type: string
          full_legal_name: string | null
          id: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          document_path: string
          document_type: string
          full_legal_name?: string | null
          id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          document_path?: string
          document_type?: string
          full_legal_name?: string | null
          id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      login_activity: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          device_info: string | null
          id: string
          ip_address: string | null
          is_suspicious: boolean | null
          login_method: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          device_info?: string | null
          id?: string
          ip_address?: string | null
          is_suspicious?: boolean | null
          login_method?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          device_info?: string | null
          id?: string
          ip_address?: string | null
          is_suspicious?: boolean | null
          login_method?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      lottery_prizes: {
        Row: {
          achievement_id: string
          created_at: string
          id: string
          is_active: boolean | null
          rarity_weight: number
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          rarity_weight: number
        }
        Update: {
          achievement_id?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          rarity_weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "lottery_prizes_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lottery_prizes_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_items: {
        Row: {
          btax_price: number
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          payload: NonNullable<Json>
          per_user_limit: number | null
          slug: string
          sort_order: number
          stock: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          btax_price: number
          category: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          payload?: NonNullable<Json>
          per_user_limit?: number | null
          slug: string
          sort_order?: number
          stock?: number | null
          updated_at?: string
        }
        Update: {
          btax_price?: number
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          payload?: NonNullable<Json>
          per_user_limit?: number | null
          slug?: string
          sort_order?: number
          stock?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      mentors: {
        Row: {
          availability_schedule: Json | null
          average_rating: number | null
          bio: string | null
          created_at: string
          hourly_rate: number | null
          id: string
          is_available: boolean | null
          is_verified: boolean | null
          languages: string[] | null
          specialty: string[] | null
          total_sessions: number | null
          updated_at: string
          user_id: string
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          availability_schedule?: Json | null
          average_rating?: number | null
          bio?: string | null
          created_at?: string
          hourly_rate?: number | null
          id?: string
          is_available?: boolean | null
          is_verified?: boolean | null
          languages?: string[] | null
          specialty?: string[] | null
          total_sessions?: number | null
          updated_at?: string
          user_id: string
          years_experience?: number | null
        }
        Update: {
          availability_schedule?: Json | null
          average_rating?: number | null
          bio?: string | null
          created_at?: string
          hourly_rate?: number | null
          id?: string
          is_available?: boolean | null
          is_verified?: boolean | null
          languages?: string[] | null
          specialty?: string[] | null
          total_sessions?: number | null
          updated_at?: string
          user_id?: string
          years_experience?: number | null
        }
        Relationships: []
      }
      mentorship_sessions: {
        Row: {
          completed_at: string | null
          created_at: string
          duration_minutes: number | null
          id: string
          mentor_id: string | null
          notes: string | null
          price: number | null
          rating: number | null
          recording_url: string | null
          review: string | null
          scheduled_at: string
          session_type: string | null
          status: string | null
          student_id: string
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          mentor_id?: string | null
          notes?: string | null
          price?: number | null
          rating?: number | null
          recording_url?: string | null
          review?: string | null
          scheduled_at: string
          session_type?: string | null
          status?: string | null
          student_id: string
          topic?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          mentor_id?: string | null
          notes?: string | null
          price?: number | null
          rating?: number | null
          recording_url?: string | null
          review?: string | null
          scheduled_at?: string
          session_type?: string | null
          status?: string | null
          student_id?: string
          topic?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mentorship_sessions_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentors"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string
          created_at: string | null
          duration_seconds: number | null
          gif_url: string | null
          id: string
          is_read: boolean | null
          media_type: string | null
          media_url: string | null
          message_type: string | null
          receiver_id: string
          reply_to_id: string | null
          sender_id: string
          sticker_id: string | null
          video_url: string | null
          voice_url: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          duration_seconds?: number | null
          gif_url?: string | null
          id?: string
          is_read?: boolean | null
          media_type?: string | null
          media_url?: string | null
          message_type?: string | null
          receiver_id: string
          reply_to_id?: string | null
          sender_id: string
          sticker_id?: string | null
          video_url?: string | null
          voice_url?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          duration_seconds?: number | null
          gif_url?: string | null
          id?: string
          is_read?: boolean | null
          media_type?: string | null
          media_url?: string | null
          message_type?: string | null
          receiver_id?: string
          reply_to_id?: string | null
          sender_id?: string
          sticker_id?: string | null
          video_url?: string | null
          voice_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      mining_sessions: {
        Row: {
          hash_rate: number | null
          id: string
          is_active: boolean | null
          session_end: string | null
          session_start: string
          tokens_earned: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          hash_rate?: number | null
          id?: string
          is_active?: boolean | null
          session_end?: string | null
          session_start?: string
          tokens_earned?: number | null
          user_id: string
        }
        Update: {
          hash_rate?: number | null
          id?: string
          is_active?: boolean | null
          session_end?: string | null
          session_start?: string
          tokens_earned?: number | null
          user_id?: string
        }
        Relationships: []
      }
      news_alerts: {
        Row: {
          created_at: string
          currency: string
          event_name: string
          event_time: string
          id: string
          impact: string
          is_active: boolean
          notified: boolean
          notify_minutes_before: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency: string
          event_name: string
          event_time: string
          id?: string
          impact: string
          is_active?: boolean
          notified?: boolean
          notify_minutes_before?: number
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          event_name?: string
          event_time?: string
          id?: string
          impact?: string
          is_active?: boolean
          notified?: boolean
          notify_minutes_before?: number
          user_id?: string
        }
        Relationships: []
      }
      paper_portfolios: {
        Row: {
          created_at: string
          current_balance: number
          id: string
          initial_balance: number
          is_active: boolean | null
          portfolio_name: string
          total_profit_loss: number | null
          total_trades: number | null
          updated_at: string
          user_id: string
          winning_trades: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_balance?: number
          id?: string
          initial_balance?: number
          is_active?: boolean | null
          portfolio_name?: string
          total_profit_loss?: number | null
          total_trades?: number | null
          updated_at?: string
          user_id: string
          winning_trades?: number | null
        }
        Update: {
          created_at?: string
          current_balance?: number
          id?: string
          initial_balance?: number
          is_active?: boolean | null
          portfolio_name?: string
          total_profit_loss?: number | null
          total_trades?: number | null
          updated_at?: string
          user_id?: string
          winning_trades?: number | null
        }
        Relationships: []
      }
      paper_trades: {
        Row: {
          closed_at: string | null
          created_at: string
          entry_price: number
          exit_price: number | null
          id: string
          notes: string | null
          opened_at: string
          portfolio_id: string | null
          profit_loss: number | null
          profit_loss_percent: number | null
          quantity: number
          status: string
          stop_loss: number | null
          symbol: string
          take_profit: number | null
          trade_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          created_at?: string
          entry_price: number
          exit_price?: number | null
          id?: string
          notes?: string | null
          opened_at?: string
          portfolio_id?: string | null
          profit_loss?: number | null
          profit_loss_percent?: number | null
          quantity: number
          status?: string
          stop_loss?: number | null
          symbol: string
          take_profit?: number | null
          trade_type: string
          user_id: string
        }
        Update: {
          closed_at?: string | null
          created_at?: string
          entry_price?: number
          exit_price?: number | null
          id?: string
          notes?: string | null
          opened_at?: string
          portfolio_id?: string | null
          profit_loss?: number | null
          profit_loss_percent?: number | null
          quantity?: number
          status?: string
          stop_loss?: number | null
          symbol?: string
          take_profit?: number | null
          trade_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "paper_trades_portfolio_id_fkey"
            columns: ["portfolio_id"]
            isOneToOne: false
            referencedRelation: "paper_portfolios"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_proofs: {
        Row: {
          created_at: string
          id: string
          image_url: string
          notes: string | null
          payment_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          notes?: string | null
          payment_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          notes?: string | null
          payment_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_proofs_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_local: number | null
          amount_usd: number
          completed_at: string | null
          created_at: string | null
          crypto_network: string | null
          crypto_tx_hash: string | null
          crypto_wallet_address: string | null
          id: string
          invoice_expires_at: string | null
          local_currency: string | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          payment_status: Database["public"]["Enums"]["payment_status"] | null
          payment_tier: Database["public"]["Enums"]["payment_tier"]
          transaction_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_local?: number | null
          amount_usd: number
          completed_at?: string | null
          created_at?: string | null
          crypto_network?: string | null
          crypto_tx_hash?: string | null
          crypto_wallet_address?: string | null
          id?: string
          invoice_expires_at?: string | null
          local_currency?: string | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
          payment_tier: Database["public"]["Enums"]["payment_tier"]
          transaction_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount_local?: number | null
          amount_usd?: number
          completed_at?: string | null
          created_at?: string | null
          crypto_network?: string | null
          crypto_tx_hash?: string | null
          crypto_wallet_address?: string | null
          id?: string
          invoice_expires_at?: string | null
          local_currency?: string | null
          payment_method?: Database["public"]["Enums"]["payment_method"]
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
          payment_tier?: Database["public"]["Enums"]["payment_tier"]
          transaction_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      paystack_webhook_events: {
        Row: {
          amount_minor: number | null
          created_at: string
          currency: string | null
          error: string | null
          event_type: string
          id: string
          new_status: string | null
          prior_status: string | null
          raw: Json | null
          reference: string | null
          signature_valid: boolean
        }
        ComputedFields: never
        Insert: {
          amount_minor?: number | null
          created_at?: string
          currency?: string | null
          error?: string | null
          event_type: string
          id?: string
          new_status?: string | null
          prior_status?: string | null
          raw?: Json | null
          reference?: string | null
          signature_valid?: boolean
        }
        Update: {
          amount_minor?: number | null
          created_at?: string
          currency?: string | null
          error?: string | null
          event_type?: string
          id?: string
          new_status?: string | null
          prior_status?: string | null
          raw?: Json | null
          reference?: string | null
          signature_valid?: boolean
        }
        Relationships: []
      }
      price_alerts: {
        Row: {
          created_at: string
          direction: string
          id: string
          is_active: boolean
          is_triggered: boolean
          symbol: string
          target_price: number
          triggered_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          direction?: string
          id?: string
          is_active?: boolean
          is_triggered?: boolean
          symbol: string
          target_price: number
          triggered_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          direction?: string
          id?: string
          is_active?: boolean
          is_triggered?: boolean
          symbol?: string
          target_price?: number
          triggered_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profile_challenges: {
        Row: {
          challenge_description: string
          challenge_name: string
          challenge_type: string
          created_at: string | null
          currency_reward: number | null
          end_date: string
          id: string
          is_active: boolean | null
          start_date: string
          target_section: string | null
          target_value: number
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          challenge_description: string
          challenge_name: string
          challenge_type: string
          created_at?: string | null
          currency_reward?: number | null
          end_date: string
          id?: string
          is_active?: boolean | null
          start_date: string
          target_section?: string | null
          target_value: number
          xp_reward: number
        }
        Update: {
          challenge_description?: string
          challenge_name?: string
          challenge_type?: string
          created_at?: string | null
          currency_reward?: number | null
          end_date?: string
          id?: string
          is_active?: boolean | null
          start_date?: string
          target_section?: string | null
          target_value?: number
          xp_reward?: number
        }
        Relationships: []
      }
      profile_history: {
        Row: {
          avatar_url: string | null
          bio: string | null
          change_type: string
          changed_fields: string[] | null
          country: string | null
          created_at: string
          display_name: string | null
          id: string
          phone_number: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          change_type?: string
          changed_fields?: string[] | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          phone_number?: string | null
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          change_type?: string
          changed_fields?: string[] | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          phone_number?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profile_section_engagement: {
        Row: {
          created_at: string | null
          id: string
          interaction_count: number | null
          last_viewed_at: string | null
          profile_id: string
          section_name: string
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          interaction_count?: number | null
          last_viewed_at?: string | null
          profile_id: string
          section_name: string
          view_count?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          interaction_count?: number | null
          last_viewed_at?: string | null
          profile_id?: string
          section_name?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_section_engagement_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_views: {
        Row: {
          id: string
          profile_id: string
          referrer: string | null
          user_agent: string | null
          viewed_at: string
          viewer_city: string | null
          viewer_continent: string | null
          viewer_country: string | null
          viewer_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          profile_id: string
          referrer?: string | null
          user_agent?: string | null
          viewed_at?: string
          viewer_city?: string | null
          viewer_continent?: string | null
          viewer_country?: string | null
          viewer_id?: string | null
        }
        Update: {
          id?: string
          profile_id?: string
          referrer?: string | null
          user_agent?: string | null
          viewed_at?: string
          viewer_city?: string | null
          viewer_continent?: string | null
          viewer_country?: string | null
          viewer_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_views_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          achievement_streak: number | null
          activated_at: string | null
          active_title: string | null
          atlas_camera: Json | null
          avatar_url: string | null
          best_achievement_streak: number | null
          bio: string | null
          citizenship_rank: string | null
          continent: string | null
          country: string | null
          created_at: string
          date_of_birth: string | null
          display_name: string
          email: string | null
          energy_mode: string
          full_name: string | null
          github_handle: string | null
          google_id: string | null
          id: string
          instagram_handle: string | null
          is_africa: boolean | null
          is_nigeria: boolean | null
          is_verified: boolean | null
          kyc_status: string | null
          kyc_verified_at: string | null
          language: string | null
          last_achievement_date: string | null
          last_login_at: string | null
          linkedin_url: string | null
          mining_level: number | null
          payment_completed: boolean | null
          payment_required: boolean | null
          payment_tier: Database["public"]["Enums"]["payment_tier"] | null
          phone_number: string | null
          profile_badge: string | null
          profile_tier: string | null
          profile_visibility: string | null
          rank_level: number | null
          show_email: boolean | null
          streak_days: number | null
          theme_accent_color: string | null
          theme_background: string | null
          theme_custom_pattern_url: string | null
          theme_font: string | null
          theme_layout: string | null
          theme_preference: string | null
          timezone: string | null
          total_trades: number | null
          twitter_handle: string | null
          unlocked_titles: string[] | null
          updated_at: string
          username: string | null
          verification_badge: string | null
          virtual_currency: number | null
          website_url: string | null
          win_rate: number | null
          xp_points: number | null
        }
        ComputedFields: never
        Insert: {
          achievement_streak?: number | null
          activated_at?: string | null
          active_title?: string | null
          atlas_camera?: Json | null
          avatar_url?: string | null
          best_achievement_streak?: number | null
          bio?: string | null
          citizenship_rank?: string | null
          continent?: string | null
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          display_name: string
          email?: string | null
          energy_mode?: string
          full_name?: string | null
          github_handle?: string | null
          google_id?: string | null
          id: string
          instagram_handle?: string | null
          is_africa?: boolean | null
          is_nigeria?: boolean | null
          is_verified?: boolean | null
          kyc_status?: string | null
          kyc_verified_at?: string | null
          language?: string | null
          last_achievement_date?: string | null
          last_login_at?: string | null
          linkedin_url?: string | null
          mining_level?: number | null
          payment_completed?: boolean | null
          payment_required?: boolean | null
          payment_tier?: Database["public"]["Enums"]["payment_tier"] | null
          phone_number?: string | null
          profile_badge?: string | null
          profile_tier?: string | null
          profile_visibility?: string | null
          rank_level?: number | null
          show_email?: boolean | null
          streak_days?: number | null
          theme_accent_color?: string | null
          theme_background?: string | null
          theme_custom_pattern_url?: string | null
          theme_font?: string | null
          theme_layout?: string | null
          theme_preference?: string | null
          timezone?: string | null
          total_trades?: number | null
          twitter_handle?: string | null
          unlocked_titles?: string[] | null
          updated_at?: string
          username?: string | null
          verification_badge?: string | null
          virtual_currency?: number | null
          website_url?: string | null
          win_rate?: number | null
          xp_points?: number | null
        }
        Update: {
          achievement_streak?: number | null
          activated_at?: string | null
          active_title?: string | null
          atlas_camera?: Json | null
          avatar_url?: string | null
          best_achievement_streak?: number | null
          bio?: string | null
          citizenship_rank?: string | null
          continent?: string | null
          country?: string | null
          created_at?: string
          date_of_birth?: string | null
          display_name?: string
          email?: string | null
          energy_mode?: string
          full_name?: string | null
          github_handle?: string | null
          google_id?: string | null
          id?: string
          instagram_handle?: string | null
          is_africa?: boolean | null
          is_nigeria?: boolean | null
          is_verified?: boolean | null
          kyc_status?: string | null
          kyc_verified_at?: string | null
          language?: string | null
          last_achievement_date?: string | null
          last_login_at?: string | null
          linkedin_url?: string | null
          mining_level?: number | null
          payment_completed?: boolean | null
          payment_required?: boolean | null
          payment_tier?: Database["public"]["Enums"]["payment_tier"] | null
          phone_number?: string | null
          profile_badge?: string | null
          profile_tier?: string | null
          profile_visibility?: string | null
          rank_level?: number | null
          show_email?: boolean | null
          streak_days?: number | null
          theme_accent_color?: string | null
          theme_background?: string | null
          theme_custom_pattern_url?: string | null
          theme_font?: string | null
          theme_layout?: string | null
          theme_preference?: string | null
          timezone?: string | null
          total_trades?: number | null
          twitter_handle?: string | null
          unlocked_titles?: string[] | null
          updated_at?: string
          username?: string | null
          verification_badge?: string | null
          virtual_currency?: number | null
          website_url?: string | null
          win_rate?: number | null
          xp_points?: number | null
        }
        Relationships: []
      }
      prop_daily_stats: {
        Row: {
          created_at: string
          daily_pnl: number
          daily_pnl_percent: number
          ending_balance: number
          id: string
          prop_account_id: string
          starting_balance: number
          trade_date: string
          trades_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_pnl?: number
          daily_pnl_percent?: number
          ending_balance: number
          id?: string
          prop_account_id: string
          starting_balance: number
          trade_date?: string
          trades_count?: number
          user_id: string
        }
        Update: {
          created_at?: string
          daily_pnl?: number
          daily_pnl_percent?: number
          ending_balance?: number
          id?: string
          prop_account_id?: string
          starting_balance?: number
          trade_date?: string
          trades_count?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prop_daily_stats_prop_account_id_fkey"
            columns: ["prop_account_id"]
            isOneToOne: false
            referencedRelation: "user_prop_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      prop_pass_history: {
        Row: {
          final_balance: number
          final_pnl_percent: number
          id: string
          passed_at: string
          prop_account_id: string
          tier_id: string
          total_trades: number
          trading_days: number
          user_id: string
          win_rate: number
        }
        ComputedFields: never
        Insert: {
          final_balance: number
          final_pnl_percent: number
          id?: string
          passed_at?: string
          prop_account_id: string
          tier_id: string
          total_trades?: number
          trading_days?: number
          user_id: string
          win_rate?: number
        }
        Update: {
          final_balance?: number
          final_pnl_percent?: number
          id?: string
          passed_at?: string
          prop_account_id?: string
          tier_id?: string
          total_trades?: number
          trading_days?: number
          user_id?: string
          win_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "prop_pass_history_prop_account_id_fkey"
            columns: ["prop_account_id"]
            isOneToOne: false
            referencedRelation: "user_prop_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prop_pass_history_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "prop_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      prop_payout_requests: {
        Row: {
          admin_note: string | null
          company_share: number
          created_at: string
          id: string
          prop_account_id: string
          requested_balance: number
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          student_payout: number
          tier_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          company_share: number
          created_at?: string
          id?: string
          prop_account_id: string
          requested_balance: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_payout: number
          tier_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_note?: string | null
          company_share?: number
          created_at?: string
          id?: string
          prop_account_id?: string
          requested_balance?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          student_payout?: number
          tier_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prop_payout_requests_prop_account_id_fkey"
            columns: ["prop_account_id"]
            isOneToOne: false
            referencedRelation: "user_prop_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prop_payout_requests_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "prop_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prop_payout_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      prop_tiers: {
        Row: {
          account_size: number
          activation_naira: number
          badge_icon: string | null
          challenge_fee: number
          created_at: string
          description: string | null
          id: string
          is_active: boolean | null
          ladder_order: number | null
          max_daily_loss_percent: number
          max_total_drawdown_percent: number
          max_trading_days: number
          min_trading_days: number
          payout_target_balance: number
          profit_split_percent: number
          profit_target_percent: number
          required_passes: number
          student_payout: number
          tier_level: number
          tier_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_size?: number
          activation_naira?: number
          badge_icon?: string | null
          challenge_fee?: number
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          ladder_order?: number | null
          max_daily_loss_percent?: number
          max_total_drawdown_percent?: number
          max_trading_days?: number
          min_trading_days?: number
          payout_target_balance?: number
          profit_split_percent?: number
          profit_target_percent?: number
          required_passes?: number
          student_payout?: number
          tier_level?: number
          tier_name: string
          updated_at?: string
        }
        Update: {
          account_size?: number
          activation_naira?: number
          badge_icon?: string | null
          challenge_fee?: number
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          ladder_order?: number | null
          max_daily_loss_percent?: number
          max_total_drawdown_percent?: number
          max_trading_days?: number
          min_trading_days?: number
          payout_target_balance?: number
          profit_split_percent?: number
          profit_target_percent?: number
          required_passes?: number
          student_payout?: number
          tier_level?: number
          tier_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      prop_trades: {
        Row: {
          closed_at: string | null
          comment: string | null
          commission: number | null
          created_at: string
          entry_price: number
          exit_price: number | null
          id: string
          lot_size: number
          magic_number: number | null
          mt5_ticket: number | null
          opened_at: string
          profit_loss: number | null
          prop_account_id: string
          seen_at: string | null
          source: string
          status: string
          stop_loss: number | null
          swap: number | null
          symbol: string
          take_profit: number | null
          trade_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          comment?: string | null
          commission?: number | null
          created_at?: string
          entry_price: number
          exit_price?: number | null
          id?: string
          lot_size?: number
          magic_number?: number | null
          mt5_ticket?: number | null
          opened_at?: string
          profit_loss?: number | null
          prop_account_id: string
          seen_at?: string | null
          source?: string
          status?: string
          stop_loss?: number | null
          swap?: number | null
          symbol: string
          take_profit?: number | null
          trade_type: string
          user_id: string
        }
        Update: {
          closed_at?: string | null
          comment?: string | null
          commission?: number | null
          created_at?: string
          entry_price?: number
          exit_price?: number | null
          id?: string
          lot_size?: number
          magic_number?: number | null
          mt5_ticket?: number | null
          opened_at?: string
          profit_loss?: number | null
          prop_account_id?: string
          seen_at?: string | null
          source?: string
          status?: string
          stop_loss?: number | null
          swap?: number | null
          symbol?: string
          take_profit?: number | null
          trade_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prop_trades_prop_account_id_fkey"
            columns: ["prop_account_id"]
            isOneToOne: false
            referencedRelation: "user_prop_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      purchases: {
        Row: {
          amount_btax: number
          created_at: string
          id: string
          product_id: string
          user_id: string
          wallet_transaction_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_btax: number
          created_at?: string
          id?: string
          product_id: string
          user_id: string
          wallet_transaction_id?: string | null
        }
        Update: {
          amount_btax?: number
          created_at?: string
          id?: string
          product_id?: string
          user_id?: string
          wallet_transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchases_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "academy_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchases_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchases_wallet_transaction_id_fkey"
            columns: ["wallet_transaction_id"]
            isOneToOne: false
            referencedRelation: "wallet_transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean | null
          max_uses: number | null
          user_id: string
          uses_count: number | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          max_uses?: number | null
          user_id: string
          uses_count?: number | null
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          max_uses?: number | null
          user_id?: string
          uses_count?: number | null
        }
        Relationships: []
      }
      referrals: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          referral_code: string
          referred_id: string
          referrer_id: string
          reward_claimed: boolean | null
          status: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          referral_code: string
          referred_id: string
          referrer_id: string
          reward_claimed?: boolean | null
          status?: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          referral_code?: string
          referred_id?: string
          referrer_id?: string
          reward_claimed?: boolean | null
          status?: string
        }
        Relationships: []
      }
      reward_distributions: {
        Row: {
          btax_amount: number
          created_at: string
          id: string
          note: string | null
          reward_type: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          btax_amount: number
          created_at?: string
          id?: string
          note?: string | null
          reward_type?: string | null
          user_id: string
        }
        Update: {
          btax_amount?: number
          created_at?: string
          id?: string
          note?: string | null
          reward_type?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_distributions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      risk_settings: {
        Row: {
          created_at: string
          daily_loss_limit_pct: number
          daily_pnl: number
          id: string
          is_locked: boolean
          last_reset_date: string
          lockout_reason: string | null
          max_drawdown_pct: number
          max_open_positions: number
          starting_balance: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_loss_limit_pct?: number
          daily_pnl?: number
          id?: string
          is_locked?: boolean
          last_reset_date?: string
          lockout_reason?: string | null
          max_drawdown_pct?: number
          max_open_positions?: number
          starting_balance?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          daily_loss_limit_pct?: number
          daily_pnl?: number
          id?: string
          is_locked?: boolean
          last_reset_date?: string
          lockout_reason?: string | null
          max_drawdown_pct?: number
          max_open_positions?: number
          starting_balance?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      room_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          is_pinned: boolean | null
          message_type: string | null
          metadata: Json | null
          room_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_pinned?: boolean | null
          message_type?: string | null
          metadata?: Json | null
          room_id?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_pinned?: boolean | null
          message_type?: string | null
          metadata?: Json | null
          room_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_messages_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "trading_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      room_participants: {
        Row: {
          id: string
          is_banned: boolean | null
          is_muted: boolean | null
          joined_at: string
          left_at: string | null
          role: string | null
          room_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_banned?: boolean | null
          is_muted?: boolean | null
          joined_at?: string
          left_at?: string | null
          role?: string | null
          room_id?: string | null
          user_id: string
        }
        Update: {
          id?: string
          is_banned?: boolean | null
          is_muted?: boolean | null
          joined_at?: string
          left_at?: string | null
          role?: string | null
          room_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_participants_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "trading_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      season_leaderboard: {
        Row: {
          created_at: string
          id: string
          rank: number | null
          season_achievements: number | null
          season_id: string
          season_xp: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          rank?: number | null
          season_achievements?: number | null
          season_id: string
          season_xp?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          rank?: number | null
          season_achievements?: number | null
          season_id?: string
          season_xp?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "season_leaderboard_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "achievement_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsor_allocations: {
        Row: {
          btax_amount: number
          created_at: string
          id: string
          note: string | null
          sponsor_user_id: string
          student_user_id: string
        }
        ComputedFields: never
        Insert: {
          btax_amount: number
          created_at?: string
          id?: string
          note?: string | null
          sponsor_user_id: string
          student_user_id: string
        }
        Update: {
          btax_amount?: number
          created_at?: string
          id?: string
          note?: string | null
          sponsor_user_id?: string
          student_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sponsor_allocations_sponsor_user_id_fkey"
            columns: ["sponsor_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sponsor_allocations_student_user_id_fkey"
            columns: ["student_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      sticker_packs: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_premium: boolean | null
          name: string
          price_coins: number | null
          thumbnail_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_premium?: boolean | null
          name: string
          price_coins?: number | null
          thumbnail_url?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_premium?: boolean | null
          name?: string
          price_coins?: number | null
          thumbnail_url?: string | null
        }
        Relationships: []
      }
      stickers: {
        Row: {
          created_at: string | null
          emoji_shortcode: string | null
          id: string
          image_url: string
          name: string
          pack_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          emoji_shortcode?: string | null
          id?: string
          image_url: string
          name: string
          pack_id?: string | null
        }
        Update: {
          created_at?: string | null
          emoji_shortcode?: string | null
          id?: string
          image_url?: string
          name?: string
          pack_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stickers_pack_id_fkey"
            columns: ["pack_id"]
            isOneToOne: false
            referencedRelation: "sticker_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_tiers: {
        Row: {
          ai_queries_per_day: number | null
          badge_color: string | null
          can_access_live_rooms: boolean | null
          can_access_mentors: boolean | null
          created_at: string
          features: Json | null
          id: string
          max_journal_entries: number | null
          max_paper_trades: number | null
          price_monthly: number
          price_yearly: number
          tier_level: number
          tier_name: string
        }
        ComputedFields: never
        Insert: {
          ai_queries_per_day?: number | null
          badge_color?: string | null
          can_access_live_rooms?: boolean | null
          can_access_mentors?: boolean | null
          created_at?: string
          features?: Json | null
          id?: string
          max_journal_entries?: number | null
          max_paper_trades?: number | null
          price_monthly?: number
          price_yearly?: number
          tier_level?: number
          tier_name: string
        }
        Update: {
          ai_queries_per_day?: number | null
          badge_color?: string | null
          can_access_live_rooms?: boolean | null
          can_access_mentors?: boolean | null
          created_at?: string
          features?: Json | null
          id?: string
          max_journal_entries?: number | null
          max_paper_trades?: number | null
          price_monthly?: number
          price_yearly?: number
          tier_level?: number
          tier_name?: string
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          admin_id: string | null
          admin_replied_at: string | null
          admin_reply: string | null
          category: string | null
          created_at: string
          id: string
          message: string
          priority: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          admin_replied_at?: string | null
          admin_reply?: string | null
          category?: string | null
          created_at?: string
          id?: string
          message: string
          priority?: string
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_id?: string | null
          admin_replied_at?: string | null
          admin_reply?: string | null
          category?: string | null
          created_at?: string
          id?: string
          message?: string
          priority?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trade_analytics_snapshots: {
        Row: {
          avg_risk_reward: number
          best_trade: number
          created_at: string
          cumulative_pnl: number
          daily_pnl: number
          equity: number
          id: string
          losing_trades: number
          max_drawdown: number
          snapshot_date: string
          total_trades: number
          user_id: string
          win_rate: number
          winning_trades: number
          worst_trade: number
        }
        ComputedFields: never
        Insert: {
          avg_risk_reward?: number
          best_trade?: number
          created_at?: string
          cumulative_pnl?: number
          daily_pnl?: number
          equity?: number
          id?: string
          losing_trades?: number
          max_drawdown?: number
          snapshot_date: string
          total_trades?: number
          user_id: string
          win_rate?: number
          winning_trades?: number
          worst_trade?: number
        }
        Update: {
          avg_risk_reward?: number
          best_trade?: number
          created_at?: string
          cumulative_pnl?: number
          daily_pnl?: number
          equity?: number
          id?: string
          losing_trades?: number
          max_drawdown?: number
          snapshot_date?: string
          total_trades?: number
          user_id?: string
          win_rate?: number
          winning_trades?: number
          worst_trade?: number
        }
        Relationships: []
      }
      trader_accounts: {
        Row: {
          account_name: string
          account_size_naira: number
          created_at: string
          current_balance: number
          daily_loss_limit_percent: number
          highest_balance: number
          id: string
          is_first_account: boolean
          max_drawdown_percent: number
          payout_count: number
          profit_target_percent: number
          status: string
          tier_level: number
          total_payout_naira: number
          total_trades: number
          updated_at: string
          user_id: string
          win_rate: number | null
          xp_earned: number
          xp_required_next: number
        }
        ComputedFields: never
        Insert: {
          account_name?: string
          account_size_naira?: number
          created_at?: string
          current_balance?: number
          daily_loss_limit_percent?: number
          highest_balance?: number
          id?: string
          is_first_account?: boolean
          max_drawdown_percent?: number
          payout_count?: number
          profit_target_percent?: number
          status?: string
          tier_level?: number
          total_payout_naira?: number
          total_trades?: number
          updated_at?: string
          user_id: string
          win_rate?: number | null
          xp_earned?: number
          xp_required_next?: number
        }
        Update: {
          account_name?: string
          account_size_naira?: number
          created_at?: string
          current_balance?: number
          daily_loss_limit_percent?: number
          highest_balance?: number
          id?: string
          is_first_account?: boolean
          max_drawdown_percent?: number
          payout_count?: number
          profit_target_percent?: number
          status?: string
          tier_level?: number
          total_payout_naira?: number
          total_trades?: number
          updated_at?: string
          user_id?: string
          win_rate?: number | null
          xp_earned?: number
          xp_required_next?: number
        }
        Relationships: []
      }
      trader_sentiment: {
        Row: {
          created_at: string
          direction: string
          id: string
          symbol: string
          user_id: string
          vote_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          direction: string
          id?: string
          symbol: string
          user_id: string
          vote_date?: string
        }
        Update: {
          created_at?: string
          direction?: string
          id?: string
          symbol?: string
          user_id?: string
          vote_date?: string
        }
        Relationships: []
      }
      trading_competitions: {
        Row: {
          competition_name: string
          created_at: string
          description: string | null
          end_date: string
          entry_fee: number | null
          id: string
          max_participants: number | null
          prize_pool: number | null
          rules: Json | null
          start_date: string
          status: string
        }
        ComputedFields: never
        Insert: {
          competition_name: string
          created_at?: string
          description?: string | null
          end_date: string
          entry_fee?: number | null
          id?: string
          max_participants?: number | null
          prize_pool?: number | null
          rules?: Json | null
          start_date: string
          status?: string
        }
        Update: {
          competition_name?: string
          created_at?: string
          description?: string | null
          end_date?: string
          entry_fee?: number | null
          id?: string
          max_participants?: number | null
          prize_pool?: number | null
          rules?: Json | null
          start_date?: string
          status?: string
        }
        Relationships: []
      }
      trading_journal: {
        Row: {
          ai_analysis: string | null
          ai_suggestions: Json | null
          created_at: string
          emotional_state: string | null
          entry_date: string
          goals_for_tomorrow: string | null
          id: string
          lessons_learned: string | null
          market_sentiment: string | null
          post_market_notes: string | null
          pre_market_notes: string | null
          screenshots: string[] | null
          tags: string[] | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: string | null
          ai_suggestions?: Json | null
          created_at?: string
          emotional_state?: string | null
          entry_date?: string
          goals_for_tomorrow?: string | null
          id?: string
          lessons_learned?: string | null
          market_sentiment?: string | null
          post_market_notes?: string | null
          pre_market_notes?: string | null
          screenshots?: string[] | null
          tags?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_analysis?: string | null
          ai_suggestions?: Json | null
          created_at?: string
          emotional_state?: string | null
          entry_date?: string
          goals_for_tomorrow?: string | null
          id?: string
          lessons_learned?: string | null
          market_sentiment?: string | null
          post_market_notes?: string | null
          pre_market_notes?: string | null
          screenshots?: string[] | null
          tags?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trading_rooms: {
        Row: {
          created_at: string
          current_participants: number | null
          host_id: string
          id: string
          is_live: boolean | null
          max_participants: number | null
          required_tier: number | null
          room_description: string | null
          room_name: string
          room_type: string | null
          scheduled_start: string | null
          tags: string[] | null
          thumbnail_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_participants?: number | null
          host_id: string
          id?: string
          is_live?: boolean | null
          max_participants?: number | null
          required_tier?: number | null
          room_description?: string | null
          room_name: string
          room_type?: string | null
          scheduled_start?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_participants?: number | null
          host_id?: string
          id?: string
          is_live?: boolean | null
          max_participants?: number | null
          required_tier?: number | null
          room_description?: string | null
          room_name?: string
          room_type?: string | null
          scheduled_start?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_achievement_evolution: {
        Row: {
          base_achievement_id: string
          evolved_achievement_id: string
          evolved_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          base_achievement_id: string
          evolved_achievement_id: string
          evolved_at?: string
          id?: string
          user_id: string
        }
        Update: {
          base_achievement_id?: string
          evolved_achievement_id?: string
          evolved_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievement_evolution_base_achievement_id_fkey"
            columns: ["base_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_achievement_evolution_base_achievement_id_fkey"
            columns: ["base_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_achievement_evolution_evolved_achievement_id_fkey"
            columns: ["evolved_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_achievement_evolution_evolved_achievement_id_fkey"
            columns: ["evolved_achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achievement_id: string
          awarded_at: string | null
          cinematic_watched: boolean | null
          combo_size: number | null
          id: string
          part_of_combo: boolean | null
          progress: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          awarded_at?: string | null
          cinematic_watched?: boolean | null
          combo_size?: number | null
          id?: string
          part_of_combo?: boolean | null
          progress?: Json | null
          user_id: string
        }
        Update: {
          achievement_id?: string
          awarded_at?: string | null
          cinematic_watched?: boolean | null
          combo_size?: number | null
          id?: string
          part_of_combo?: boolean | null
          progress?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievement_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      user_battle_pass: {
        Row: {
          battle_pass_id: string | null
          claimed_rewards: string[] | null
          created_at: string
          current_level: number | null
          current_xp: number | null
          id: string
          is_premium: boolean | null
          purchased_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          battle_pass_id?: string | null
          claimed_rewards?: string[] | null
          created_at?: string
          current_level?: number | null
          current_xp?: number | null
          id?: string
          is_premium?: boolean | null
          purchased_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          battle_pass_id?: string | null
          claimed_rewards?: string[] | null
          created_at?: string
          current_level?: number | null
          current_xp?: number | null
          id?: string
          is_premium?: boolean | null
          purchased_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_battle_pass_battle_pass_id_fkey"
            columns: ["battle_pass_id"]
            isOneToOne: false
            referencedRelation: "battle_passes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_challenge_progress: {
        Row: {
          challenge_id: string
          completed_at: string | null
          created_at: string
          current_progress: number | null
          id: string
          is_completed: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          completed_at?: string | null
          created_at?: string
          current_progress?: number | null
          id?: string
          is_completed?: boolean | null
          user_id: string
        }
        Update: {
          challenge_id?: string
          completed_at?: string | null
          created_at?: string
          current_progress?: number | null
          id?: string
          is_completed?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_challenge_progress_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "achievement_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_collectibles: {
        Row: {
          acquired_at: string
          collectible_id: string
          id: string
          is_equipped: boolean | null
          serial_number: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string
          collectible_id: string
          id?: string
          is_equipped?: boolean | null
          serial_number?: number | null
          user_id: string
        }
        Update: {
          acquired_at?: string
          collectible_id?: string
          id?: string
          is_equipped?: boolean | null
          serial_number?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_collectibles_collectible_id_fkey"
            columns: ["collectible_id"]
            isOneToOne: false
            referencedRelation: "collectibles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_combos: {
        Row: {
          combo_id: string
          id: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          combo_id: string
          id?: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          combo_id?: string
          id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_combos_combo_id_fkey"
            columns: ["combo_id"]
            isOneToOne: false
            referencedRelation: "achievement_combos"
            referencedColumns: ["id"]
          },
        ]
      }
      user_locations: {
        Row: {
          accuracy_source: string
          avatar_url: string | null
          city: string | null
          country: string | null
          country_code: string | null
          created_at: string
          display_name: string | null
          id: string
          is_online: boolean | null
          is_trading: boolean
          last_seen_at: string
          last_trade_at: string | null
          latitude: number | null
          longitude: number | null
          region: string | null
          share_precision: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy_source?: string
          avatar_url?: string | null
          city?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          is_online?: boolean | null
          is_trading?: boolean
          last_seen_at?: string
          last_trade_at?: string | null
          latitude?: number | null
          longitude?: number | null
          region?: string | null
          share_precision?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          accuracy_source?: string
          avatar_url?: string | null
          city?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          is_online?: boolean | null
          is_trading?: boolean
          last_seen_at?: string
          last_trade_at?: string | null
          latitude?: number | null
          longitude?: number | null
          region?: string | null
          share_precision?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_materials: {
        Row: {
          created_at: string
          id: string
          material_id: string
          quantity: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          material_id: string
          quantity?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          material_id?: string
          quantity?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_materials_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "achievement_materials"
            referencedColumns: ["id"]
          },
        ]
      }
      user_milestones: {
        Row: {
          id: string
          milestone_id: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          milestone_id: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          id?: string
          milestone_id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_milestones_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "achievement_milestones"
            referencedColumns: ["id"]
          },
        ]
      }
      user_prop_accounts: {
        Row: {
          access_code: string
          account_balance: number
          account_rules: string | null
          admin_message: string | null
          assigned_by: string | null
          consistency_threshold_percent: number
          contest_id: string | null
          created_at: string
          credentials_sent_at: string | null
          current_equity: number
          failed_at: string | null
          highest_balance: number
          id: string
          losing_trades: number
          max_daily_loss_hit: boolean | null
          max_drawdown_hit: boolean | null
          metaapi_account_id: string | null
          metaapi_region: string | null
          mt5_broker: string | null
          mt5_free_margin: number | null
          mt5_investor_password: string | null
          mt5_last_error: string | null
          mt5_last_sync_at: string | null
          mt5_login: string | null
          mt5_margin: number | null
          mt5_open_positions: number
          mt5_password: string | null
          mt5_server: string | null
          mt5_sync_enabled: boolean
          mt5_sync_status: string
          passed_at: string | null
          phase: string
          profit_target_hit: boolean | null
          starting_balance: number
          status: string
          tier_id: string
          total_pnl: number
          total_trades: number
          trading_days: number
          updated_at: string
          user_id: string
          winning_trades: number
        }
        ComputedFields: never
        Insert: {
          access_code: string
          account_balance?: number
          account_rules?: string | null
          admin_message?: string | null
          assigned_by?: string | null
          consistency_threshold_percent?: number
          contest_id?: string | null
          created_at?: string
          credentials_sent_at?: string | null
          current_equity?: number
          failed_at?: string | null
          highest_balance?: number
          id?: string
          losing_trades?: number
          max_daily_loss_hit?: boolean | null
          max_drawdown_hit?: boolean | null
          metaapi_account_id?: string | null
          metaapi_region?: string | null
          mt5_broker?: string | null
          mt5_free_margin?: number | null
          mt5_investor_password?: string | null
          mt5_last_error?: string | null
          mt5_last_sync_at?: string | null
          mt5_login?: string | null
          mt5_margin?: number | null
          mt5_open_positions?: number
          mt5_password?: string | null
          mt5_server?: string | null
          mt5_sync_enabled?: boolean
          mt5_sync_status?: string
          passed_at?: string | null
          phase?: string
          profit_target_hit?: boolean | null
          starting_balance?: number
          status?: string
          tier_id: string
          total_pnl?: number
          total_trades?: number
          trading_days?: number
          updated_at?: string
          user_id: string
          winning_trades?: number
        }
        Update: {
          access_code?: string
          account_balance?: number
          account_rules?: string | null
          admin_message?: string | null
          assigned_by?: string | null
          consistency_threshold_percent?: number
          contest_id?: string | null
          created_at?: string
          credentials_sent_at?: string | null
          current_equity?: number
          failed_at?: string | null
          highest_balance?: number
          id?: string
          losing_trades?: number
          max_daily_loss_hit?: boolean | null
          max_drawdown_hit?: boolean | null
          metaapi_account_id?: string | null
          metaapi_region?: string | null
          mt5_broker?: string | null
          mt5_free_margin?: number | null
          mt5_investor_password?: string | null
          mt5_last_error?: string | null
          mt5_last_sync_at?: string | null
          mt5_login?: string | null
          mt5_margin?: number | null
          mt5_open_positions?: number
          mt5_password?: string | null
          mt5_server?: string | null
          mt5_sync_enabled?: boolean
          mt5_sync_status?: string
          passed_at?: string | null
          phase?: string
          profit_target_hit?: boolean | null
          starting_balance?: number
          status?: string
          tier_id?: string
          total_pnl?: number
          total_trades?: number
          trading_days?: number
          updated_at?: string
          user_id?: string
          winning_trades?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_prop_accounts_contest_id_fkey"
            columns: ["contest_id"]
            isOneToOne: false
            referencedRelation: "contests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_prop_accounts_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "prop_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_sticker_packs: {
        Row: {
          id: string
          pack_id: string | null
          purchased_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          pack_id?: string | null
          purchased_at?: string | null
          user_id: string
        }
        Update: {
          id?: string
          pack_id?: string | null
          purchased_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_sticker_packs_pack_id_fkey"
            columns: ["pack_id"]
            isOneToOne: false
            referencedRelation: "sticker_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_strategies: {
        Row: {
          asset: string
          created_at: string
          id: string
          is_deployed: boolean
          name: string
          stop_loss: string | null
          take_profit: string | null
          timeframe: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asset: string
          created_at?: string
          id?: string
          is_deployed?: boolean
          name: string
          stop_loss?: string | null
          take_profit?: string | null
          timeframe: string
          user_id: string
        }
        Update: {
          asset?: string
          created_at?: string
          id?: string
          is_deployed?: boolean
          name?: string
          stop_loss?: string | null
          take_profit?: string | null
          timeframe?: string
          user_id?: string
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          auto_renew: boolean | null
          billing_cycle: string | null
          created_at: string
          expires_at: string | null
          id: string
          started_at: string
          status: string
          tier_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_renew?: boolean | null
          billing_cycle?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          started_at?: string
          status?: string
          tier_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_renew?: boolean | null
          billing_cycle?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          started_at?: string
          status?: string
          tier_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_subscriptions_tier_id_fkey"
            columns: ["tier_id"]
            isOneToOne: false
            referencedRelation: "subscription_tiers"
            referencedColumns: ["id"]
          },
        ]
      }
      user_watchlists: {
        Row: {
          created_at: string
          id: string
          name: string
          symbols: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name?: string
          symbols?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          symbols?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wallet_topup_requests: {
        Row: {
          btax_preview: number
          created_at: string
          id: string
          naira_amount: number
          payer_note: string | null
          rate_at_submission: number
          receipt_url: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["topup_status"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          btax_preview: number
          created_at?: string
          id?: string
          naira_amount: number
          payer_note?: string | null
          rate_at_submission: number
          receipt_url?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["topup_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          btax_preview?: number
          created_at?: string
          id?: string
          naira_amount?: number
          payer_note?: string | null
          rate_at_submission?: number
          receipt_url?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["topup_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          btax_amount: number
          created_at: string
          description: string | null
          id: string
          naira_amount: number
          reference: string | null
          status: string
          type: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          btax_amount: number
          created_at?: string
          description?: string | null
          id?: string
          naira_amount?: number
          reference?: string | null
          status?: string
          type: string
          wallet_id: string
        }
        Update: {
          btax_amount?: number
          created_at?: string
          description?: string | null
          id?: string
          naira_amount?: number
          reference?: string | null
          status?: string
          type?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      wallets: {
        Row: {
          btax_balance: number
          btax_earned_total: number
          btax_spent_total: number
          created_at: string
          id: string
          naira_balance: number
          naira_funded_total: number
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          btax_balance?: number
          btax_earned_total?: number
          btax_spent_total?: number
          created_at?: string
          id?: string
          naira_balance?: number
          naira_funded_total?: number
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          btax_balance?: number
          btax_earned_total?: number
          btax_spent_total?: number
          created_at?: string
          id?: string
          naira_balance?: number
          naira_funded_total?: number
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      webauthn_credentials: {
        Row: {
          counter: number
          created_at: string
          credential_id: string
          device_name: string | null
          id: string
          last_used_at: string | null
          public_key: string
          transports: string[] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          counter?: number
          created_at?: string
          credential_id: string
          device_name?: string | null
          id?: string
          last_used_at?: string | null
          public_key: string
          transports?: string[] | null
          user_id: string
        }
        Update: {
          counter?: number
          created_at?: string
          credential_id?: string
          device_name?: string | null
          id?: string
          last_used_at?: string | null
          public_key?: string
          transports?: string[] | null
          user_id?: string
        }
        Relationships: []
      }
      xp_ledger: {
        Row: {
          amount: number
          created_at: string
          id: string
          metadata: NonNullable<Json>
          source: string
          source_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          source: string
          source_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          source?: string
          source_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      xp_quest_progress: {
        Row: {
          claimed_at: string | null
          completed_at: string | null
          id: string
          period_start: string
          progress: number
          quest_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          completed_at?: string | null
          id?: string
          period_start: string
          progress?: number
          quest_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          claimed_at?: string | null
          completed_at?: string | null
          id?: string
          period_start?: string
          progress?: number
          quest_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "xp_quest_progress_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "xp_quests"
            referencedColumns: ["id"]
          },
        ]
      }
      xp_quests: {
        Row: {
          btax_reward: number
          category: string | null
          created_at: string
          description: string | null
          icon: string | null
          id: string
          is_active: boolean
          period: string
          quest_key: string
          sort_order: number
          target: number
          title: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          btax_reward?: number
          category?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean
          period: string
          quest_key: string
          sort_order?: number
          target: number
          title: string
          xp_reward?: number
        }
        Update: {
          btax_reward?: number
          category?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean
          period?: string
          quest_key?: string
          sort_order?: number
          target?: number
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      xp_tier_config: {
        Row: {
          account_size_naira: number
          badge_icon: string | null
          btax_reward: number
          cosmetic_reward: NonNullable<Json>
          created_at: string
          daily_loss_limit_percent: number
          id: string
          is_active: boolean
          max_accounts: number
          max_drawdown_percent: number
          payout_naira: number
          profit_split_percent: number
          profit_target_percent: number
          rules_description: string | null
          tier_level: number
          tier_name: string
          unlock_feature: string | null
          xp_required: number
        }
        ComputedFields: never
        Insert: {
          account_size_naira: number
          badge_icon?: string | null
          btax_reward?: number
          cosmetic_reward?: NonNullable<Json>
          created_at?: string
          daily_loss_limit_percent?: number
          id?: string
          is_active?: boolean
          max_accounts?: number
          max_drawdown_percent?: number
          payout_naira?: number
          profit_split_percent?: number
          profit_target_percent?: number
          rules_description?: string | null
          tier_level: number
          tier_name: string
          unlock_feature?: string | null
          xp_required: number
        }
        Update: {
          account_size_naira?: number
          badge_icon?: string | null
          btax_reward?: number
          cosmetic_reward?: NonNullable<Json>
          created_at?: string
          daily_loss_limit_percent?: number
          id?: string
          is_active?: boolean
          max_accounts?: number
          max_drawdown_percent?: number
          payout_naira?: number
          profit_split_percent?: number
          profit_target_percent?: number
          rules_description?: string | null
          tier_level?: number
          tier_name?: string
          unlock_feature?: string | null
          xp_required?: number
        }
        Relationships: []
      }
    }
    Views: {
      achievement_stats: {
        Row: {
          category: string | null
          id: string | null
          name: string | null
          rarity: string | null
          unlock_count: number | null
          unlock_percentage: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      profile_analytics_summary: {
        Row: {
          countries_count: number | null
          last_viewed_at: string | null
          profile_id: string | null
          total_views: number | null
          unique_visitors: number | null
          views_last_30_days: number | null
          views_last_7_days: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "profile_views_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      world_map_country_counts: {
        Row: {
          country: string | null
          country_code: string | null
          trader_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      admin_update_account_request: {
        Args: {
          _admin_notes?: string
          _reason?: string
          _request_id: string
          _status: string
        }
        Returns: undefined
      }
      allocate_sponsor_btax: {
        Args: {
          p_btax_amount: number
          p_note?: string
          p_student_user_id: string
        }
        Returns: string
      }
      apply_mt5_snapshot: {
        Args: { p_account_id: string; p_snapshot: Json }
        Returns: undefined
      }
      approve_admin_request: {
        Args: { _note?: string; _request_id: string }
        Returns: undefined
      }
      approve_prop_payout: {
        Args: { p_note?: string; p_request_id: string }
        Returns: undefined
      }
      approve_wallet_topup: {
        Args: { p_note?: string; p_request_id: string }
        Returns: string
      }
      atlas_admin_users: {
        Args: {
          p_country?: string
          p_filter?: string
          p_limit?: number
          p_offset?: number
          p_search?: string
        }
        Returns: {
          accuracy_source: string
          avatar_url: string
          city: string
          country: string
          country_code: string
          created_at: string
          display_name: string
          email: string
          is_online: boolean
          is_trading: boolean
          last_seen_at: string
          last_trade_at: string
          latitude: number
          longitude: number
          open_positions: number
          region: string
          share_precision: string
          total_payments: number
          user_id: string
        }[]
      }
      atlas_country_breakdown: {
        Args: Record<PropertyKey, never>
        Returns: {
          country: string
          country_code: string
          online_now: number
          revenue: number
          total_users: number
          trading_now: number
        }[]
      }
      atlas_public_users: {
        Args: {
          p_limit?: number
          p_only_online?: boolean
          p_only_trading?: boolean
        }
        Returns: {
          avatar_url: string
          country: string
          country_code: string
          display_name: string
          is_online: boolean
          is_trading: boolean
          last_seen_at: string
          latitude: number
          longitude: number
          precision_level: string
          user_id: string
        }[]
      }
      atlas_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      award_xp: {
        Args: {
          p_amount: number
          p_metadata?: Json
          p_source: string
          p_source_id?: string
          p_user_id: string
        }
        Returns: string
      }
      claim_quest: { Args: { p_progress_id: string }; Returns: undefined }
      cleanup_class_analytics: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      contest_baseline_balance: { Args: { p_user_id: string }; Returns: number }
      fund_wallet: {
        Args: {
          p_description?: string
          p_naira_amount: number
          p_reference?: string
          p_user_id: string
        }
        Returns: string
      }
      get_class_analytics_retention: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_my_admin_role: { Args: Record<PropertyKey, never>; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_class_member: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      is_class_muted: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      is_class_staff: {
        Args: { _course_id: string; _user_id: string }
        Returns: boolean
      }
      marketplace_purchase: { Args: { p_item_id: string }; Returns: string }
      mt5_accounts_to_sync: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          metaapi_account_id: string
          metaapi_region: string
          mt5_investor_password: string
          mt5_login: string
          mt5_server: string
          user_id: string
        }[]
      }
      mt5_mark_provisioned: {
        Args: { p_account_id: string; p_metaapi_id: string; p_region: string }
        Returns: undefined
      }
      mt5_record_error: {
        Args: { p_account_id: string; p_error: string }
        Returns: undefined
      }
      mt5_set_credentials: {
        Args: {
          p_account_id: string
          p_broker: string
          p_investor_password: string
          p_login: string
          p_server: string
        }
        Returns: undefined
      }
      notify_class_event: {
        Args: {
          p_course_id: string
          p_icon?: string
          p_message: string
          p_title: string
          p_type?: string
        }
        Returns: number
      }
      profit_share_leaderboard: {
        Args: { p_limit?: number }
        Returns: {
          account_balance: number
          avatar_url: string
          badge_icon: string
          display_name: string
          platform_share: number
          profit_split_percent: number
          tier_name: string
          total_pnl: number
          trader_share: number
          user_id: string
        }[]
      }
      purge_class_analytics: { Args: { _days: number }; Returns: number }
      recompute_active_contests: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      recompute_contest: { Args: { p_contest_id: string }; Returns: undefined }
      recompute_contest_entry: {
        Args: { p_entry_id: string }
        Returns: undefined
      }
      refresh_quest_progress: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      reject_admin_request: {
        Args: { _note?: string; _request_id: string }
        Returns: undefined
      }
      reject_prop_payout: {
        Args: { p_note?: string; p_request_id: string }
        Returns: undefined
      }
      reject_wallet_topup: {
        Args: { p_note?: string; p_request_id: string }
        Returns: undefined
      }
      request_prop_payout: { Args: { p_account_id: string }; Returns: string }
      rerank_contest: { Args: { p_contest_id: string }; Returns: undefined }
      reward_user: {
        Args: {
          p_btax_amount: number
          p_note?: string
          p_reward_type?: string
          p_user_id: string
        }
        Returns: string
      }
      rollback_btax_audit: {
        Args: { p_audit_id: string; p_reason?: string }
        Returns: undefined
      }
      set_admin_pin: { Args: { _pin: string }; Returns: undefined }
      set_class_analytics_retention: {
        Args: { _days: number }
        Returns: number
      }
      set_my_location_privacy: {
        Args: { p_precision: string }
        Returns: undefined
      }
      spend_wallet: {
        Args: {
          p_btax_amount: number
          p_description?: string
          p_reference?: string
        }
        Returns: string
      }
      submit_admin_request: {
        Args: {
          _display_name: string
          _email: string
          _face_photo_path: string
          _pin: string
          _requested_role: string
        }
        Returns: string
      }
      system_approve_wallet_topup: {
        Args: { p_reference: string; p_request_id: string }
        Returns: string
      }
      transfer_btax: {
        Args: { p_amount: number; p_note?: string; p_recipient: string }
        Returns: string
      }
      update_achievement_streak: {
        Args: { user_id_param: string }
        Returns: number
      }
      update_btax_rules: {
        Args: {
          p_daily_cap: number
          p_fee_pct: number
          p_min_transfer: number
          p_rate: number
          p_reason?: string
        }
        Returns: undefined
      }
      update_marketplace_item: {
        Args: {
          p_id: string
          p_is_active: boolean
          p_price: number
          p_reason?: string
          p_stock: number
        }
        Returns: undefined
      }
      validate_referral_code: {
        Args: { p_code: string }
        Returns: {
          code: string
          user_id: string
        }[]
      }
      verify_admin_pin: { Args: { _pin: string }; Returns: boolean }
    }
    Enums: {
      app_role:
        | "student"
        | "investor"
        | "admin"
        | "moderator"
        | "super_admin"
        | "editor"
        | "customer_support"
        | "finance"
        | "sponsor"
      class_role: "mentor" | "moderator" | "student" | "muted" | "banned"
      live_session_provider: "jitsi" | "daily" | "external"
      payment_method:
        | "paystack"
        | "flutterwave"
        | "bank_transfer"
        | "ussd"
        | "voucher"
        | "crypto_trc20"
        | "crypto_bsc"
      payment_status:
        | "pending"
        | "processing"
        | "completed"
        | "failed"
        | "expired"
      payment_tier: "NIGERIA" | "AFRICA" | "INTERNATIONAL"
      topup_status: "pending" | "approved" | "rejected"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "student",
        "investor",
        "admin",
        "moderator",
        "super_admin",
        "editor",
        "customer_support",
        "finance",
        "sponsor",
      ],
      class_role: ["mentor", "moderator", "student", "muted", "banned"],
      live_session_provider: ["jitsi", "daily", "external"],
      payment_method: [
        "paystack",
        "flutterwave",
        "bank_transfer",
        "ussd",
        "voucher",
        "crypto_trc20",
        "crypto_bsc",
      ],
      payment_status: [
        "pending",
        "processing",
        "completed",
        "failed",
        "expired",
      ],
      payment_tier: ["NIGERIA", "AFRICA", "INTERNATIONAL"],
      topup_status: ["pending", "approved", "rejected"],
    },
  },
} as const
