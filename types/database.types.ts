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
      activity_log: {
        Row: {
          activity_type: string
          created_at: string
          description: string
          entity_id: string
          entity_type: string
          id: string
          metadata: Json | null
          user_id: string | null
          user_name: string | null
        }
        Insert: {
          activity_type: string
          created_at?: string
          description: string
          entity_id: string
          entity_type: string
          id?: string
          metadata?: Json | null
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          activity_type?: string
          created_at?: string
          description?: string
          entity_id?: string
          entity_type?: string
          id?: string
          metadata?: Json | null
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          assigned_to: string | null
          company_name: string | null
          created_at: string
          customer_name: string
          email: string | null
          event_type: Database["public"]["Enums"]["event_type"] | null
          first_contact_at: string | null
          id: string
          landing_page_url: string | null
          lead_number: number
          loss_reason: string | null
          message: string | null
          phone: string
          product_interest: string | null
          quantity_estimate: number | null
          referrer_url: string | null
          source: Database["public"]["Enums"]["lead_source"]
          status: Database["public"]["Enums"]["lead_status"]
          status_changed_at: string
          updated_at: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        Insert: {
          assigned_to?: string | null
          company_name?: string | null
          created_at?: string
          customer_name: string
          email?: string | null
          event_type?: Database["public"]["Enums"]["event_type"] | null
          first_contact_at?: string | null
          id?: string
          landing_page_url?: string | null
          lead_number?: number
          loss_reason?: string | null
          message?: string | null
          phone: string
          product_interest?: string | null
          quantity_estimate?: number | null
          referrer_url?: string | null
          source?: Database["public"]["Enums"]["lead_source"]
          status?: Database["public"]["Enums"]["lead_status"]
          status_changed_at?: string
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          assigned_to?: string | null
          company_name?: string | null
          created_at?: string
          customer_name?: string
          email?: string | null
          event_type?: Database["public"]["Enums"]["event_type"] | null
          first_contact_at?: string | null
          id?: string
          landing_page_url?: string | null
          lead_number?: number
          loss_reason?: string | null
          message?: string | null
          phone?: string
          product_interest?: string | null
          quantity_estimate?: number | null
          referrer_url?: string | null
          source?: Database["public"]["Enums"]["lead_source"]
          status?: Database["public"]["Enums"]["lead_status"]
          status_changed_at?: string
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          author_id: string | null
          author_name: string | null
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          is_pinned: boolean
          note_text: string
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          author_name?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          is_pinned?: boolean
          note_text: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          is_pinned?: boolean
          note_text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notes_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string
          customization_notes: string | null
          design_proof_url: string | null
          id: string
          line_total: number
          logo_file_url: string | null
          order_id: string
          product_name: string
          quantity: number
          sort_order: number
          unit_price: number
        }
        Insert: {
          created_at?: string
          customization_notes?: string | null
          design_proof_url?: string | null
          id?: string
          line_total: number
          logo_file_url?: string | null
          order_id: string
          product_name: string
          quantity: number
          sort_order?: number
          unit_price: number
        }
        Update: {
          created_at?: string
          customization_notes?: string | null
          design_proof_url?: string | null
          id?: string
          line_total?: number
          logo_file_url?: string | null
          order_id?: string
          product_name?: string
          quantity?: number
          sort_order?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          amount_paid: number
          assigned_to: string | null
          company_name: string | null
          confirmed_at: string | null
          created_at: string
          created_by: string | null
          customer_name: string
          delivered_at: string | null
          delivery_address: string | null
          delivery_deadline: string | null
          discount_amount: number
          email: string | null
          event_type: Database["public"]["Enums"]["event_type"] | null
          id: string
          lead_id: string | null
          order_number: string
          paid_at: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          phone: string
          production_started_at: string | null
          ready_at: string | null
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total_amount: number
          updated_at: string
          vat_amount: number
        }
        Insert: {
          amount_paid?: number
          assigned_to?: string | null
          company_name?: string | null
          confirmed_at?: string | null
          created_at?: string
          created_by?: string | null
          customer_name: string
          delivered_at?: string | null
          delivery_address?: string | null
          delivery_deadline?: string | null
          discount_amount?: number
          email?: string | null
          event_type?: Database["public"]["Enums"]["event_type"] | null
          id?: string
          lead_id?: string | null
          order_number: string
          paid_at?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phone: string
          production_started_at?: string | null
          ready_at?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total_amount: number
          updated_at?: string
          vat_amount?: number
        }
        Update: {
          amount_paid?: number
          assigned_to?: string | null
          company_name?: string | null
          confirmed_at?: string | null
          created_at?: string
          created_by?: string | null
          customer_name?: string
          delivered_at?: string | null
          delivery_address?: string | null
          delivery_deadline?: string | null
          discount_amount?: number
          email?: string | null
          event_type?: Database["public"]["Enums"]["event_type"] | null
          id?: string
          lead_id?: string | null
          order_number?: string
          paid_at?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phone?: string
          production_started_at?: string | null
          ready_at?: string | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          total_amount?: number
          updated_at?: string
          vat_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "orders_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_links: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          expires_at: string
          external_payment_id: string | null
          id: string
          order_id: string
          paid_at: string | null
          payment_method: Database["public"]["Enums"]["payment_method"] | null
          payment_url: string
          provider: string
          status: string
          transaction_id: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          expires_at: string
          external_payment_id?: string | null
          id?: string
          order_id: string
          paid_at?: string | null
          payment_method?: Database["public"]["Enums"]["payment_method"] | null
          payment_url: string
          provider: string
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          expires_at?: string
          external_payment_id?: string | null
          id?: string
          order_id?: string
          paid_at?: string | null
          payment_method?: Database["public"]["Enums"]["payment_method"] | null
          payment_url?: string
          provider?: string
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_links_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_links_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_transactions: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          order_id: string
          paid_at: string
          payment_link_id: string | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          provider: string
          provider_response: Json | null
          refunded_at: string | null
          status: string
          transaction_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          order_id: string
          paid_at?: string
          payment_link_id?: string | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          provider: string
          provider_response?: Json | null
          refunded_at?: string | null
          status?: string
          transaction_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          order_id?: string
          paid_at?: string
          payment_link_id?: string | null
          payment_method?: Database["public"]["Enums"]["payment_method"]
          provider?: string
          provider_response?: Json | null
          refunded_at?: string | null
          status?: string
          transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_transactions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_transactions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_transactions_payment_link_id_fkey"
            columns: ["payment_link_id"]
            isOneToOne: false
            referencedRelation: "payment_links"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          created_at: string
          full_name: string
          id: string
          is_active: boolean
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          full_name: string
          id: string
          is_active?: boolean
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          is_active?: boolean
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      dashboard_stats: {
        Row: {
          in_production_count: number | null
          leads_this_week: number | null
          leads_today: number | null
          new_leads_count: number | null
          orders_today: number | null
          pending_payments_amount: number | null
          pending_payments_count: number | null
          revenue_this_week: number | null
          revenue_today: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      generate_order_number: { Args: never; Returns: string }
      log_activity: {
        Args: {
          p_activity_type: string
          p_description: string
          p_entity_id: string
          p_entity_type: string
          p_metadata?: Json
          p_user_id?: string
        }
        Returns: string
      }
    }
    Enums: {
      event_type:
        | "graduation"
        | "corporate"
        | "national_day"
        | "wedding"
        | "ramadan"
        | "other"
      lead_source:
        | "landing_page"
        | "whatsapp"
        | "walk_in"
        | "referral"
        | "repeat"
      lead_status: "new" | "contacted" | "quoted" | "won" | "lost"
      order_status:
        | "new"
        | "quoted"
        | "confirmed"
        | "in_production"
        | "ready"
        | "delivered"
        | "cancelled"
      payment_method:
        | "cash"
        | "bank_transfer"
        | "stc_pay"
        | "card"
        | "apple_pay"
        | "tabby"
        | "tamara"
      payment_status: "unpaid" | "partial" | "paid" | "refunded"
      user_role: "owner" | "staff"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      event_type: [
        "graduation",
        "corporate",
        "national_day",
        "wedding",
        "ramadan",
        "other",
      ],
      lead_source: [
        "landing_page",
        "whatsapp",
        "walk_in",
        "referral",
        "repeat",
      ],
      lead_status: ["new", "contacted", "quoted", "won", "lost"],
      order_status: [
        "new",
        "quoted",
        "confirmed",
        "in_production",
        "ready",
        "delivered",
        "cancelled",
      ],
      payment_method: [
        "cash",
        "bank_transfer",
        "stc_pay",
        "card",
        "apple_pay",
        "tabby",
        "tamara",
      ],
      payment_status: ["unpaid", "partial", "paid", "refunded"],
      user_role: ["owner", "staff"],
    },
  },
} as const
