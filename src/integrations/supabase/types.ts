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
      admin_users: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          password_hash: string
          role: Database["public"]["Enums"]["admin_role"]
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          password_hash: string
          role?: Database["public"]["Enums"]["admin_role"]
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          password_hash?: string
          role?: Database["public"]["Enums"]["admin_role"]
        }
        Relationships: []
      }
      apps: {
        Row: {
          allowed_business: boolean
          allowed_individual: boolean
          base_price: number
          code: string
          created_at: string
          description: string | null
          icon: string | null
          id: string
          is_active: boolean
          name: string
        }
        Insert: {
          allowed_business?: boolean
          allowed_individual?: boolean
          base_price?: number
          code: string
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          allowed_business?: boolean
          allowed_individual?: boolean
          base_price?: number
          code?: string
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: []
      }
      cart_items: {
        Row: {
          app_id: string
          cart_id: string
          created_at: string
          discount: number
          id: string
          net_amount: number
          plan_name: string | null
          price: number
          quantity: number
          tax: number
        }
        Insert: {
          app_id: string
          cart_id: string
          created_at?: string
          discount?: number
          id?: string
          net_amount: number
          plan_name?: string | null
          price: number
          quantity?: number
          tax?: number
        }
        Update: {
          app_id?: string
          cart_id?: string
          created_at?: string
          discount?: number
          id?: string
          net_amount?: number
          plan_name?: string | null
          price?: number
          quantity?: number
          tax?: number
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_cart_id_fkey"
            columns: ["cart_id"]
            isOneToOne: false
            referencedRelation: "carts"
            referencedColumns: ["id"]
          },
        ]
      }
      carts: {
        Row: {
          created_at: string
          id: string
          status: Database["public"]["Enums"]["cart_status"]
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          status?: Database["public"]["Enums"]["cart_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          status?: Database["public"]["Enums"]["cart_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "carts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      gst_details: {
        Row: {
          created_at: string
          gst_number: string
          id: string
          is_primary: boolean
          registered_address: string
          user_id: string
        }
        Insert: {
          created_at?: string
          gst_number: string
          id?: string
          is_primary?: boolean
          registered_address: string
          user_id: string
        }
        Update: {
          created_at?: string
          gst_number?: string
          id?: string
          is_primary?: boolean
          registered_address?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gst_details_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          created_at: string
          id: string
          invoice_date: string
          invoice_number: string
          invoice_pdf_url: string | null
          transaction_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          invoice_date?: string
          invoice_number: string
          invoice_pdf_url?: string | null
          transaction_id: string
        }
        Update: {
          created_at?: string
          id?: string
          invoice_date?: string
          invoice_number?: string
          invoice_pdf_url?: string | null
          transaction_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: true
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      kyc_details: {
        Row: {
          billing_address_line1: string
          billing_address_line2: string | null
          city: string
          country: string
          created_at: string
          dob: string | null
          id: string
          id_proof_file_url: string | null
          id_proof_number: string
          id_proof_type: Database["public"]["Enums"]["id_proof_type"]
          kyc_status: Database["public"]["Enums"]["kyc_status"]
          pincode: string
          remarks: string | null
          state: string
          updated_at: string
          user_id: string
        }
        Insert: {
          billing_address_line1: string
          billing_address_line2?: string | null
          city: string
          country?: string
          created_at?: string
          dob?: string | null
          id?: string
          id_proof_file_url?: string | null
          id_proof_number: string
          id_proof_type: Database["public"]["Enums"]["id_proof_type"]
          kyc_status?: Database["public"]["Enums"]["kyc_status"]
          pincode: string
          remarks?: string | null
          state: string
          updated_at?: string
          user_id: string
        }
        Update: {
          billing_address_line1?: string
          billing_address_line2?: string | null
          city?: string
          country?: string
          created_at?: string
          dob?: string | null
          id?: string
          id_proof_file_url?: string | null
          id_proof_number?: string
          id_proof_type?: Database["public"]["Enums"]["id_proof_type"]
          kyc_status?: Database["public"]["Enums"]["kyc_status"]
          pincode?: string
          remarks?: string | null
          state?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kyc_details_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          channel: Database["public"]["Enums"]["notification_channel"]
          created_at: string
          id: string
          is_read: boolean
          message: string
          status: Database["public"]["Enums"]["notification_status"]
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Insert: {
          channel: Database["public"]["Enums"]["notification_channel"]
          created_at?: string
          id?: string
          is_read?: boolean
          message: string
          status?: Database["public"]["Enums"]["notification_status"]
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          channel?: Database["public"]["Enums"]["notification_channel"]
          created_at?: string
          id?: string
          is_read?: boolean
          message?: string
          status?: Database["public"]["Enums"]["notification_status"]
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      otps: {
        Row: {
          channel: Database["public"]["Enums"]["otp_channel"]
          code: string
          created_at: string
          expires_at: string
          id: string
          is_used: boolean
          user_id: string
        }
        Insert: {
          channel: Database["public"]["Enums"]["otp_channel"]
          code: string
          created_at?: string
          expires_at: string
          id?: string
          is_used?: boolean
          user_id: string
        }
        Update: {
          channel?: Database["public"]["Enums"]["otp_channel"]
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          is_used?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "otps_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          phone: string
          status: Database["public"]["Enums"]["user_status"]
          updated_at: string
          user_type: Database["public"]["Enums"]["user_type"]
        }
        Insert: {
          created_at?: string
          email: string
          id: string
          name: string
          phone: string
          status?: Database["public"]["Enums"]["user_status"]
          updated_at?: string
          user_type: Database["public"]["Enums"]["user_type"]
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string
          status?: Database["public"]["Enums"]["user_status"]
          updated_at?: string
          user_type?: Database["public"]["Enums"]["user_type"]
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          app_id: string
          auto_renew: boolean
          cancelled_at: string | null
          created_at: string
          end_date: string | null
          id: string
          plan_name: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["subscription_status"]
          user_id: string
        }
        Insert: {
          app_id: string
          auto_renew?: boolean
          cancelled_at?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          plan_name?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          user_id: string
        }
        Update: {
          app_id?: string
          auto_renew?: boolean
          cancelled_at?: string | null
          created_at?: string
          end_date?: string | null
          id?: string
          plan_name?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          basic_charges: number
          cart_id: string | null
          created_at: string
          discount_amount: number
          grand_total: number
          id: string
          payment_mode: Database["public"]["Enums"]["payment_mode"] | null
          payment_reference: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          tax_amount: number
          user_id: string
        }
        Insert: {
          basic_charges?: number
          cart_id?: string | null
          created_at?: string
          discount_amount?: number
          grand_total: number
          id?: string
          payment_mode?: Database["public"]["Enums"]["payment_mode"] | null
          payment_reference?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          tax_amount?: number
          user_id: string
        }
        Update: {
          basic_charges?: number
          cart_id?: string | null
          created_at?: string
          discount_amount?: number
          grand_total?: number
          id?: string
          payment_mode?: Database["public"]["Enums"]["payment_mode"] | null
          payment_reference?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          tax_amount?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_cart_id_fkey"
            columns: ["cart_id"]
            isOneToOne: false
            referencedRelation: "carts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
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
      admin_role: "SUPER_ADMIN" | "SUPPORT"
      cart_status: "ACTIVE" | "CHECKED_OUT" | "ABANDONED"
      id_proof_type: "PAN" | "AADHAAR"
      kyc_status: "PENDING" | "VERIFIED" | "REJECTED"
      notification_channel: "EMAIL" | "SMS" | "WHATSAPP"
      notification_status: "SENT" | "FAILED" | "PENDING"
      notification_type:
        | "REGISTRATION"
        | "ACTIVATION"
        | "PAYMENT"
        | "SUBSCRIPTION"
        | "GENERAL"
      otp_channel: "EMAIL" | "SMS"
      payment_mode: "UPI" | "CARD" | "NET_BANKING" | "BANK_TRANSFER"
      payment_status: "SUCCESS" | "FAILED" | "PENDING" | "REFUNDED"
      subscription_status:
        | "ACTIVE"
        | "EXPIRED"
        | "CANCELLED"
        | "PENDING_PAYMENT"
      user_status: "PENDING_APPROVAL" | "ACTIVE" | "REJECTED" | "BLOCKED"
      user_type: "BUSINESS" | "INDIVIDUAL"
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
      admin_role: ["SUPER_ADMIN", "SUPPORT"],
      cart_status: ["ACTIVE", "CHECKED_OUT", "ABANDONED"],
      id_proof_type: ["PAN", "AADHAAR"],
      kyc_status: ["PENDING", "VERIFIED", "REJECTED"],
      notification_channel: ["EMAIL", "SMS", "WHATSAPP"],
      notification_status: ["SENT", "FAILED", "PENDING"],
      notification_type: [
        "REGISTRATION",
        "ACTIVATION",
        "PAYMENT",
        "SUBSCRIPTION",
        "GENERAL",
      ],
      otp_channel: ["EMAIL", "SMS"],
      payment_mode: ["UPI", "CARD", "NET_BANKING", "BANK_TRANSFER"],
      payment_status: ["SUCCESS", "FAILED", "PENDING", "REFUNDED"],
      subscription_status: [
        "ACTIVE",
        "EXPIRED",
        "CANCELLED",
        "PENDING_PAYMENT",
      ],
      user_status: ["PENDING_APPROVAL", "ACTIVE", "REJECTED", "BLOCKED"],
      user_type: ["BUSINESS", "INDIVIDUAL"],
    },
  },
} as const
