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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      appointment_events: {
        Row: {
          appointment_id: string
          created_at: string
          event_type_code: string
          id: string
          metadata: Json
          new_status_code: string | null
          notes_ar: string | null
          notes_fr: string | null
          old_status_code: string | null
          performed_by_user_id: string | null
        }
        Insert: {
          appointment_id: string
          created_at?: string
          event_type_code: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
        }
        Update: {
          appointment_id?: string
          created_at?: string
          event_type_code?: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointment_events_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_participants: {
        Row: {
          appointment_id: string
          created_at: string
          guest_name: string | null
          guest_phone: string | null
          id: string
          responded_at: string | null
          response_code: string
          role_code: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          appointment_id: string
          created_at?: string
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          responded_at?: string | null
          response_code?: string
          role_code: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          appointment_id?: string
          created_at?: string
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          responded_at?: string | null
          response_code?: string
          role_code?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointment_participants_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_slot_events: {
        Row: {
          appointment_slot_id: string
          created_at: string
          event_type_code: string
          id: string
          metadata: Json
          new_status_code: string | null
          old_status_code: string | null
          performed_by_user_id: string | null
        }
        Insert: {
          appointment_slot_id: string
          created_at?: string
          event_type_code: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
        }
        Update: {
          appointment_slot_id?: string
          created_at?: string
          event_type_code?: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointment_slot_events_appointment_slot_id_fkey"
            columns: ["appointment_slot_id"]
            isOneToOne: false
            referencedRelation: "appointment_slots"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_slots: {
        Row: {
          appointment_id: string | null
          created_at: string
          ends_at: string
          id: string
          professional_profile_id: string
          starts_at: string
          status_code: string
          updated_at: string
        }
        Insert: {
          appointment_id?: string | null
          created_at?: string
          ends_at: string
          id?: string
          professional_profile_id: string
          starts_at: string
          status_code?: string
          updated_at?: string
        }
        Update: {
          appointment_id?: string | null
          created_at?: string
          ends_at?: string
          id?: string
          professional_profile_id?: string
          starts_at?: string
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_slots_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_slots_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      appointments: {
        Row: {
          address_ar: string | null
          address_fr: string | null
          appointment_date: string
          case_id: string | null
          city_code: string | null
          created_at: string
          created_by_user_id: string
          description_ar: string | null
          description_fr: string | null
          end_time: string | null
          id: string
          location_type_code: string
          professional_profile_id: string | null
          service_request_id: string | null
          start_time: string
          status_code: string
          timezone: string | null
          title_ar: string | null
          title_fr: string
          updated_at: string
        }
        Insert: {
          address_ar?: string | null
          address_fr?: string | null
          appointment_date: string
          case_id?: string | null
          city_code?: string | null
          created_at?: string
          created_by_user_id: string
          description_ar?: string | null
          description_fr?: string | null
          end_time?: string | null
          id?: string
          location_type_code?: string
          professional_profile_id?: string | null
          service_request_id?: string | null
          start_time: string
          status_code?: string
          timezone?: string | null
          title_ar?: string | null
          title_fr: string
          updated_at?: string
        }
        Update: {
          address_ar?: string | null
          address_fr?: string | null
          appointment_date?: string
          case_id?: string | null
          city_code?: string | null
          created_at?: string
          created_by_user_id?: string
          description_ar?: string | null
          description_fr?: string | null
          end_time?: string | null
          id?: string
          location_type_code?: string
          professional_profile_id?: string | null
          service_request_id?: string | null
          start_time?: string
          status_code?: string
          timezone?: string | null
          title_ar?: string | null
          title_fr?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_service_request_id_fkey"
            columns: ["service_request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      case_documents: {
        Row: {
          created_at: string
          document_number: string | null
          document_type_code: string
          expires_at: string | null
          file_path: string | null
          file_size: number | null
          id: string
          issued_at: string | null
          issued_by: string | null
          mime_type: string | null
          notes_ar: string | null
          notes_fr: string | null
          owner_user_id: string | null
          rejection_reason_ar: string | null
          rejection_reason_fr: string | null
          title_ar: string | null
          title_fr: string
          updated_at: string
          verification_status_code: string
          verified_at: string | null
          verified_by_user_id: string | null
        }
        Insert: {
          created_at?: string
          document_number?: string | null
          document_type_code: string
          expires_at?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          issued_at?: string | null
          issued_by?: string | null
          mime_type?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          owner_user_id?: string | null
          rejection_reason_ar?: string | null
          rejection_reason_fr?: string | null
          title_ar?: string | null
          title_fr: string
          updated_at?: string
          verification_status_code?: string
          verified_at?: string | null
          verified_by_user_id?: string | null
        }
        Update: {
          created_at?: string
          document_number?: string | null
          document_type_code?: string
          expires_at?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          issued_at?: string | null
          issued_by?: string | null
          mime_type?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          owner_user_id?: string | null
          rejection_reason_ar?: string | null
          rejection_reason_fr?: string | null
          title_ar?: string | null
          title_fr?: string
          updated_at?: string
          verification_status_code?: string
          verified_at?: string | null
          verified_by_user_id?: string | null
        }
        Relationships: []
      }
      case_events: {
        Row: {
          case_id: string
          created_at: string
          description_ar: string | null
          description_fr: string | null
          event_type_code: string
          id: string
          metadata: Json
          performed_by_user_id: string | null
          title_ar: string | null
          title_fr: string
        }
        Insert: {
          case_id: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          event_type_code: string
          id?: string
          metadata?: Json
          performed_by_user_id?: string | null
          title_ar?: string | null
          title_fr: string
        }
        Update: {
          case_id?: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          event_type_code?: string
          id?: string
          metadata?: Json
          performed_by_user_id?: string | null
          title_ar?: string | null
          title_fr?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_events_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      case_links: {
        Row: {
          case_id: string
          created_at: string
          created_by_user_id: string | null
          entity_id: string
          entity_type: string
          id: string
          relationship_code: string
        }
        Insert: {
          case_id: string
          created_at?: string
          created_by_user_id?: string | null
          entity_id: string
          entity_type: string
          id?: string
          relationship_code?: string
        }
        Update: {
          case_id?: string
          created_at?: string
          created_by_user_id?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          relationship_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_links_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      case_parties: {
        Row: {
          case_id: string
          created_at: string
          email: string | null
          full_name: string
          id: string
          identification_reference: string | null
          is_primary: boolean
          notes_ar: string | null
          notes_fr: string | null
          party_role_code: string
          phone: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          case_id: string
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          identification_reference?: string | null
          is_primary?: boolean
          notes_ar?: string | null
          notes_fr?: string | null
          party_role_code: string
          phone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          case_id?: string
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          identification_reference?: string | null
          is_primary?: boolean
          notes_ar?: string | null
          notes_fr?: string | null
          party_role_code?: string
          phone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "case_parties_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      cases: {
        Row: {
          assigned_to_user_id: string | null
          case_type_code: string
          closed_at: string | null
          created_at: string
          created_by_user_id: string
          description_ar: string | null
          description_fr: string | null
          id: string
          opened_at: string
          priority_code: string
          reference: string | null
          status_code: string
          title_ar: string | null
          title_fr: string
          updated_at: string
        }
        Insert: {
          assigned_to_user_id?: string | null
          case_type_code: string
          closed_at?: string | null
          created_at?: string
          created_by_user_id: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          opened_at?: string
          priority_code?: string
          reference?: string | null
          status_code?: string
          title_ar?: string | null
          title_fr: string
          updated_at?: string
        }
        Update: {
          assigned_to_user_id?: string | null
          case_type_code?: string
          closed_at?: string | null
          created_at?: string
          created_by_user_id?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          opened_at?: string
          priority_code?: string
          reference?: string | null
          status_code?: string
          title_ar?: string | null
          title_fr?: string
          updated_at?: string
        }
        Relationships: []
      }
      company_subscriptions: {
        Row: {
          billing_cycle_code: string
          cancel_at_period_end: boolean
          cancelled_at: string | null
          company_id: string
          created_at: string
          current_period_end: string | null
          current_period_start: string
          id: string
          plan_id: string
          starts_at: string
          status_code: string
          trial_ends_at: string | null
          updated_at: string
        }
        Insert: {
          billing_cycle_code?: string
          cancel_at_period_end?: boolean
          cancelled_at?: string | null
          company_id: string
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string
          id?: string
          plan_id: string
          starts_at?: string
          status_code?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Update: {
          billing_cycle_code?: string
          cancel_at_period_end?: boolean
          cancelled_at?: string | null
          company_id?: string
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string
          id?: string
          plan_id?: string
          starts_at?: string
          status_code?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "subscription_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_clause_types: {
        Row: {
          code: string
          created_at: string
          display_order: number
          id: string
          is_active: boolean
        }
        Insert: {
          code: string
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
        }
        Update: {
          code?: string
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
        }
        Relationships: []
      }
      contract_parties: {
        Row: {
          address: string | null
          contract_id: string
          created_at: string
          email: string | null
          first_name: string | null
          id: string
          identity_document_reference: string | null
          last_name: string | null
          legal_name: string
          national_id: string | null
          nationality: string | null
          party_role_id: string
          party_type_id: string
          phone: string | null
          profile_id: string | null
          representation_capacity: string | null
          represented_party_name: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          contract_id: string
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          identity_document_reference?: string | null
          last_name?: string | null
          legal_name: string
          national_id?: string | null
          nationality?: string | null
          party_role_id: string
          party_type_id: string
          phone?: string | null
          profile_id?: string | null
          representation_capacity?: string | null
          represented_party_name?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          contract_id?: string
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          identity_document_reference?: string | null
          last_name?: string | null
          legal_name?: string
          national_id?: string | null
          nationality?: string | null
          party_role_id?: string
          party_type_id?: string
          phone?: string | null
          profile_id?: string | null
          representation_capacity?: string | null
          represented_party_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_parties_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "leases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_parties_party_role_id_fkey"
            columns: ["party_role_id"]
            isOneToOne: false
            referencedRelation: "contract_party_roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_parties_party_type_id_fkey"
            columns: ["party_type_id"]
            isOneToOne: false
            referencedRelation: "party_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_parties_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_party_roles: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      contract_types: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      contract_version_clauses: {
        Row: {
          clause_number: number
          clause_type_id: string
          content: string
          contract_version_id: string
          created_at: string
          id: string
          title: string | null
        }
        Insert: {
          clause_number: number
          clause_type_id: string
          content: string
          contract_version_id: string
          created_at?: string
          id?: string
          title?: string | null
        }
        Update: {
          clause_number?: number
          clause_type_id?: string
          content?: string
          contract_version_id?: string
          created_at?: string
          id?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_version_clauses_clause_type_id_fkey"
            columns: ["clause_type_id"]
            isOneToOne: false
            referencedRelation: "contract_clause_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_version_clauses_contract_version_id_fkey"
            columns: ["contract_version_id"]
            isOneToOne: false
            referencedRelation: "contract_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_version_statuses: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
        }
        Relationships: []
      }
      contract_versions: {
        Row: {
          created_at: string
          created_by: string | null
          document_hash: string | null
          document_reference: string | null
          id: string
          language_id: string
          lease_id: string
          signed_at: string | null
          status_id: string
          validated_at: string | null
          version_number: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          document_hash?: string | null
          document_reference?: string | null
          id?: string
          language_id: string
          lease_id: string
          signed_at?: string | null
          status_id: string
          validated_at?: string | null
          version_number: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          document_hash?: string | null
          document_reference?: string | null
          id?: string
          language_id?: string
          lease_id?: string
          signed_at?: string | null
          status_id?: string
          validated_at?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "contract_versions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_versions_language_id_fkey"
            columns: ["language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_versions_lease_id_fkey"
            columns: ["lease_id"]
            isOneToOne: false
            referencedRelation: "leases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_versions_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "contract_version_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_events: {
        Row: {
          conversation_id: string
          created_at: string
          event_type_code: string
          id: string
          message_id: string | null
          metadata: Json
          performed_by_user_id: string | null
        }
        Insert: {
          conversation_id: string
          created_at?: string
          event_type_code: string
          id?: string
          message_id?: string | null
          metadata?: Json
          performed_by_user_id?: string | null
        }
        Update: {
          conversation_id?: string
          created_at?: string
          event_type_code?: string
          id?: string
          message_id?: string | null
          metadata?: Json
          performed_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversation_events_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_events_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_participants: {
        Row: {
          conversation_id: string
          id: string
          is_active: boolean | null
          joined_at: string
          last_read_at: string | null
          left_at: string | null
          role_code: string | null
          user_id: string
        }
        Insert: {
          conversation_id: string
          id?: string
          is_active?: boolean | null
          joined_at?: string
          last_read_at?: string | null
          left_at?: string | null
          role_code?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          is_active?: boolean | null
          joined_at?: string
          last_read_at?: string | null
          left_at?: string | null
          role_code?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          case_id: string | null
          conversation_type_code: string
          created_at: string
          created_by_user_id: string
          id: string
          is_active: boolean | null
          related_appointment_id: string | null
          related_case_id: string | null
          related_property_sale_id: string | null
          related_service_request_id: string | null
          status_code: string
          title_ar: string | null
          title_fr: string | null
          updated_at: string
        }
        Insert: {
          case_id?: string | null
          conversation_type_code?: string
          created_at?: string
          created_by_user_id: string
          id?: string
          is_active?: boolean | null
          related_appointment_id?: string | null
          related_case_id?: string | null
          related_property_sale_id?: string | null
          related_service_request_id?: string | null
          status_code?: string
          title_ar?: string | null
          title_fr?: string | null
          updated_at?: string
        }
        Update: {
          case_id?: string | null
          conversation_type_code?: string
          created_at?: string
          created_by_user_id?: string
          id?: string
          is_active?: boolean | null
          related_appointment_id?: string | null
          related_case_id?: string | null
          related_property_sale_id?: string | null
          related_service_request_id?: string | null
          status_code?: string
          title_ar?: string | null
          title_fr?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      document_events: {
        Row: {
          created_at: string
          document_id: string
          event_type_code: string
          id: string
          metadata: Json
          new_status_code: string | null
          notes_ar: string | null
          notes_fr: string | null
          old_status_code: string | null
          performed_by_user_id: string | null
        }
        Insert: {
          created_at?: string
          document_id: string
          event_type_code: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
        }
        Update: {
          created_at?: string
          document_id?: string
          event_type_code?: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "document_events_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      document_history: {
        Row: {
          action_code: string
          comment_ar: string | null
          comment_fr: string | null
          created_at: string
          document_id: string
          id: string
          new_status_code: string | null
          performed_by_user_id: string | null
          previous_status_code: string | null
        }
        Insert: {
          action_code: string
          comment_ar?: string | null
          comment_fr?: string | null
          created_at?: string
          document_id: string
          id?: string
          new_status_code?: string | null
          performed_by_user_id?: string | null
          previous_status_code?: string | null
        }
        Update: {
          action_code?: string
          comment_ar?: string | null
          comment_fr?: string | null
          created_at?: string
          document_id?: string
          id?: string
          new_status_code?: string | null
          performed_by_user_id?: string | null
          previous_status_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "document_history_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "case_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      document_links: {
        Row: {
          created_at: string
          created_by_user_id: string | null
          document_id: string
          entity_id: string
          entity_type: string
          id: string
          relationship_code: string
        }
        Insert: {
          created_at?: string
          created_by_user_id?: string | null
          document_id: string
          entity_id: string
          entity_type: string
          id?: string
          relationship_code?: string
        }
        Update: {
          created_at?: string
          created_by_user_id?: string | null
          document_id?: string
          entity_id?: string
          entity_type?: string
          id?: string
          relationship_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_links_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "case_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      document_parties: {
        Row: {
          access_level_code: string
          case_party_id: string
          created_at: string
          document_id: string
          id: string
        }
        Insert: {
          access_level_code?: string
          case_party_id: string
          created_at?: string
          document_id: string
          id?: string
        }
        Update: {
          access_level_code?: string
          case_party_id?: string
          created_at?: string
          document_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_parties_case_party_id_fkey"
            columns: ["case_party_id"]
            isOneToOne: false
            referencedRelation: "case_parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_parties_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      document_signatures: {
        Row: {
          certificate_reference: string | null
          created_at: string
          document_hash: string | null
          document_id: string
          id: string
          ip_address: unknown
          otp_verified: boolean
          signature_method: string
          signature_status: string
          signed_at: string | null
          signer_role_code: string
          signer_user_id: string | null
          user_agent: string | null
        }
        Insert: {
          certificate_reference?: string | null
          created_at?: string
          document_hash?: string | null
          document_id: string
          id?: string
          ip_address?: unknown
          otp_verified?: boolean
          signature_method: string
          signature_status?: string
          signed_at?: string | null
          signer_role_code: string
          signer_user_id?: string | null
          user_agent?: string | null
        }
        Update: {
          certificate_reference?: string | null
          created_at?: string
          document_hash?: string | null
          document_id?: string
          id?: string
          ip_address?: unknown
          otp_verified?: boolean
          signature_method?: string
          signature_status?: string
          signed_at?: string | null
          signer_role_code?: string
          signer_user_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "document_signatures_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sale_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      document_versions: {
        Row: {
          created_at: string
          document_id: string
          file_name: string
          file_size: number | null
          id: string
          mime_type: string | null
          storage_path: string
          uploaded_by_user_id: string
          version_number: number
        }
        Insert: {
          created_at?: string
          document_id: string
          file_name: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          storage_path: string
          uploaded_by_user_id: string
          version_number: number
        }
        Update: {
          created_at?: string
          document_id?: string
          file_name?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          storage_path?: string
          uploaded_by_user_id?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "document_versions_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          case_id: string | null
          created_at: string
          description_ar: string | null
          description_fr: string | null
          document_number: string | null
          document_type_code: string
          expires_at: string | null
          file_name: string
          file_size: number | null
          id: string
          issued_at: string | null
          mime_type: string | null
          storage_path: string
          title_ar: string | null
          title_fr: string
          updated_at: string
          uploaded_by_user_id: string
          verification_status_code: string
          verified_at: string | null
          verified_by_user_id: string | null
        }
        Insert: {
          case_id?: string | null
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          document_number?: string | null
          document_type_code: string
          expires_at?: string | null
          file_name: string
          file_size?: number | null
          id?: string
          issued_at?: string | null
          mime_type?: string | null
          storage_path: string
          title_ar?: string | null
          title_fr: string
          updated_at?: string
          uploaded_by_user_id: string
          verification_status_code?: string
          verified_at?: string | null
          verified_by_user_id?: string | null
        }
        Update: {
          case_id?: string | null
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          document_number?: string | null
          document_type_code?: string
          expires_at?: string | null
          file_name?: string
          file_size?: number | null
          id?: string
          issued_at?: string | null
          mime_type?: string | null
          storage_path?: string
          title_ar?: string | null
          title_fr?: string
          updated_at?: string
          uploaded_by_user_id?: string
          verification_status_code?: string
          verified_at?: string | null
          verified_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      intermediary_profiles: {
        Row: {
          commission_notes_ar: string | null
          commission_notes_fr: string | null
          created_at: string
          id: string
          intermediary_type_code: string
          license_or_reference: string | null
          professional_profile_id: string
          service_description_ar: string | null
          service_description_fr: string | null
          updated_at: string
        }
        Insert: {
          commission_notes_ar?: string | null
          commission_notes_fr?: string | null
          created_at?: string
          id?: string
          intermediary_type_code?: string
          license_or_reference?: string | null
          professional_profile_id: string
          service_description_ar?: string | null
          service_description_fr?: string | null
          updated_at?: string
        }
        Update: {
          commission_notes_ar?: string | null
          commission_notes_fr?: string | null
          created_at?: string
          id?: string
          intermediary_type_code?: string
          license_or_reference?: string | null
          professional_profile_id?: string
          service_description_ar?: string | null
          service_description_fr?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "intermediary_profiles_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: true
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_events: {
        Row: {
          created_at: string
          event_type_code: string
          id: string
          invoice_id: string
          metadata: Json
          new_status_code: string | null
          notes_ar: string | null
          notes_fr: string | null
          old_status_code: string | null
          performed_by_user_id: string | null
        }
        Insert: {
          created_at?: string
          event_type_code: string
          id?: string
          invoice_id: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
        }
        Update: {
          created_at?: string
          event_type_code?: string
          id?: string
          invoice_id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_events_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          created_at: string
          description_ar: string | null
          description_fr: string
          discount_amount: number
          id: string
          invoice_id: string
          line_total: number
          quantity: number
          service_id: string | null
          tax_amount: number
          tax_rate: number
          unit_price: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          description_ar?: string | null
          description_fr: string
          discount_amount?: number
          id?: string
          invoice_id: string
          line_total?: number
          quantity?: number
          service_id?: string | null
          tax_amount?: number
          tax_rate?: number
          unit_price?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_ar?: string | null
          description_fr?: string
          discount_amount?: number
          id?: string
          invoice_id?: string
          line_total?: number
          quantity?: number
          service_id?: string | null
          tax_amount?: number
          tax_rate?: number
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_items_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "profession_services"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_payments: {
        Row: {
          amount: number
          created_at: string
          currency_code: string
          id: string
          invoice_id: string
          payment_date: string
          payment_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          currency_code: string
          id?: string
          invoice_id: string
          payment_date?: string
          payment_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency_code?: string
          id?: string
          invoice_id?: string
          payment_date?: string
          payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_payments_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          case_id: string | null
          created_at: string
          currency_code: string
          customer_user_id: string | null
          discount_amount: number
          due_date: string | null
          id: string
          invoice_number: string
          issue_date: string
          issuer_user_id: string | null
          notes_ar: string | null
          notes_fr: string | null
          property_sale_id: string | null
          service_request_id: string | null
          status_code: string
          subtotal_amount: number
          tax_amount: number
          total_amount: number
          updated_at: string
        }
        Insert: {
          case_id?: string | null
          created_at?: string
          currency_code: string
          customer_user_id?: string | null
          discount_amount?: number
          due_date?: string | null
          id?: string
          invoice_number: string
          issue_date?: string
          issuer_user_id?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          property_sale_id?: string | null
          service_request_id?: string | null
          status_code?: string
          subtotal_amount?: number
          tax_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          case_id?: string | null
          created_at?: string
          currency_code?: string
          customer_user_id?: string | null
          discount_amount?: number
          due_date?: string | null
          id?: string
          invoice_number?: string
          issue_date?: string
          issuer_user_id?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          property_sale_id?: string | null
          service_request_id?: string | null
          status_code?: string
          subtotal_amount?: number
          tax_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_property_sale_id_fkey"
            columns: ["property_sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_service_request_id_fkey"
            columns: ["service_request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      languages: {
        Row: {
          code: string
          created_at: string
          direction: string
          id: string
          is_active: boolean
          name: string
          native_name: string
        }
        Insert: {
          code: string
          created_at?: string
          direction: string
          id?: string
          is_active?: boolean
          name: string
          native_name: string
        }
        Update: {
          code?: string
          created_at?: string
          direction?: string
          id?: string
          is_active?: boolean
          name?: string
          native_name?: string
        }
        Relationships: []
      }
      lease_contracts: {
        Row: {
          asset_id: string
          charges_amount: number | null
          contract_reference: string | null
          created_at: string
          currency_code: string
          end_date: string | null
          id: string
          late_payment_terms_ar: string | null
          late_payment_terms_fr: string | null
          lease_type_code: string
          owner_user_id: string
          payment_frequency_code: string
          rent_amount: number
          rental_application_id: string | null
          security_deposit_amount: number | null
          signed_at: string | null
          special_terms_ar: string | null
          special_terms_fr: string | null
          start_date: string
          status_code: string
          tenant_user_id: string | null
          terminated_at: string | null
          termination_reason_ar: string | null
          termination_reason_fr: string | null
          updated_at: string
        }
        Insert: {
          asset_id: string
          charges_amount?: number | null
          contract_reference?: string | null
          created_at?: string
          currency_code?: string
          end_date?: string | null
          id?: string
          late_payment_terms_ar?: string | null
          late_payment_terms_fr?: string | null
          lease_type_code: string
          owner_user_id: string
          payment_frequency_code: string
          rent_amount: number
          rental_application_id?: string | null
          security_deposit_amount?: number | null
          signed_at?: string | null
          special_terms_ar?: string | null
          special_terms_fr?: string | null
          start_date: string
          status_code?: string
          tenant_user_id?: string | null
          terminated_at?: string | null
          termination_reason_ar?: string | null
          termination_reason_fr?: string | null
          updated_at?: string
        }
        Update: {
          asset_id?: string
          charges_amount?: number | null
          contract_reference?: string | null
          created_at?: string
          currency_code?: string
          end_date?: string | null
          id?: string
          late_payment_terms_ar?: string | null
          late_payment_terms_fr?: string | null
          lease_type_code?: string
          owner_user_id?: string
          payment_frequency_code?: string
          rent_amount?: number
          rental_application_id?: string | null
          security_deposit_amount?: number | null
          signed_at?: string | null
          special_terms_ar?: string | null
          special_terms_fr?: string | null
          start_date?: string
          status_code?: string
          tenant_user_id?: string | null
          terminated_at?: string | null
          termination_reason_ar?: string | null
          termination_reason_fr?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lease_contracts_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lease_contracts_rental_application_id_fkey"
            columns: ["rental_application_id"]
            isOneToOne: false
            referencedRelation: "rental_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      lease_deposits: {
        Row: {
          amount: number
          created_at: string
          currency_code: string
          id: string
          lease_id: string
          notes_ar: string | null
          notes_fr: string | null
          received_at: string | null
          retained_amount: number
          retention_reason_ar: string | null
          retention_reason_fr: string | null
          returned_amount: number
          returned_at: string | null
          status_code: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          currency_code?: string
          id?: string
          lease_id: string
          notes_ar?: string | null
          notes_fr?: string | null
          received_at?: string | null
          retained_amount?: number
          retention_reason_ar?: string | null
          retention_reason_fr?: string | null
          returned_amount?: number
          returned_at?: string | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency_code?: string
          id?: string
          lease_id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          received_at?: string | null
          retained_amount?: number
          retention_reason_ar?: string | null
          retention_reason_fr?: string | null
          returned_amount?: number
          returned_at?: string | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lease_deposits_lease_id_fkey"
            columns: ["lease_id"]
            isOneToOne: false
            referencedRelation: "lease_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      lease_parties: {
        Row: {
          created_at: string
          email: string | null
          full_name: string
          id: string
          lease_id: string
          notes_ar: string | null
          notes_fr: string | null
          party_role_code: string
          phone: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          lease_id: string
          notes_ar?: string | null
          notes_fr?: string | null
          party_role_code: string
          phone?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          lease_id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          party_role_code?: string
          phone?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lease_parties_lease_id_fkey"
            columns: ["lease_id"]
            isOneToOne: false
            referencedRelation: "lease_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      lease_renewals: {
        Row: {
          created_at: string
          currency_code: string | null
          id: string
          lease_id: string
          new_end_date: string | null
          new_rent_amount: number | null
          new_start_date: string | null
          notes_ar: string | null
          notes_fr: string | null
          previous_end_date: string | null
          previous_rent_amount: number | null
          status_code: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          currency_code?: string | null
          id?: string
          lease_id: string
          new_end_date?: string | null
          new_rent_amount?: number | null
          new_start_date?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          previous_end_date?: string | null
          previous_rent_amount?: number | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency_code?: string | null
          id?: string
          lease_id?: string
          new_end_date?: string | null
          new_rent_amount?: number | null
          new_start_date?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          previous_end_date?: string | null
          previous_rent_amount?: number | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lease_renewals_lease_id_fkey"
            columns: ["lease_id"]
            isOneToOne: false
            referencedRelation: "lease_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      lease_statuses: {
        Row: {
          code: string
          created_at: string
          id: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      leases: {
        Row: {
          asset_id: string
          created_at: string
          end_date: string | null
          id: string
          lease_status_id: string
          monthly_rent: number
          notes: string | null
          owner_id: string
          payment_day: number | null
          security_deposit: number | null
          start_date: string
          tenant_user_id: string
          updated_at: string
        }
        Insert: {
          asset_id: string
          created_at?: string
          end_date?: string | null
          id?: string
          lease_status_id: string
          monthly_rent: number
          notes?: string | null
          owner_id: string
          payment_day?: number | null
          security_deposit?: number | null
          start_date: string
          tenant_user_id: string
          updated_at?: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          end_date?: string | null
          id?: string
          lease_status_id?: string
          monthly_rent?: number
          notes?: string | null
          owner_id?: string
          payment_day?: number | null
          security_deposit?: number | null
          start_date?: string
          tenant_user_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leases_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leases_lease_status_id_fkey"
            columns: ["lease_status_id"]
            isOneToOne: false
            referencedRelation: "lease_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leases_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leases_tenant_user_id_fkey"
            columns: ["tenant_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_audit_events: {
        Row: {
          actor_user_id: string | null
          created_at: string
          document_id: string | null
          event_code: string
          event_data: Json
          id: string
          ip_address: unknown
          sale_id: string | null
          user_agent: string | null
        }
        Insert: {
          actor_user_id?: string | null
          created_at?: string
          document_id?: string | null
          event_code: string
          event_data?: Json
          id?: string
          ip_address?: unknown
          sale_id?: string | null
          user_agent?: string | null
        }
        Update: {
          actor_user_id?: string | null
          created_at?: string
          document_id?: string | null
          event_code?: string
          event_data?: Json
          id?: string
          ip_address?: unknown
          sale_id?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "legal_audit_events_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sale_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legal_audit_events_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "real_estate_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_clause_template_versions: {
        Row: {
          content: string
          created_at: string
          effective_from: string | null
          effective_until: string | null
          id: string
          language_id: string
          legal_reviewed: boolean
          reviewed_at: string | null
          reviewed_by: string | null
          source_id: string | null
          template_id: string
          title: string
          version_number: number
        }
        Insert: {
          content: string
          created_at?: string
          effective_from?: string | null
          effective_until?: string | null
          id?: string
          language_id: string
          legal_reviewed?: boolean
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string | null
          template_id: string
          title: string
          version_number: number
        }
        Update: {
          content?: string
          created_at?: string
          effective_from?: string | null
          effective_until?: string | null
          id?: string
          language_id?: string
          legal_reviewed?: boolean
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string | null
          template_id?: string
          title?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "legal_clause_template_versions_language_id_fkey"
            columns: ["language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legal_clause_template_versions_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "legal_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legal_clause_template_versions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "legal_clause_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_clause_templates: {
        Row: {
          clause_type_id: string
          code: string
          contract_type_id: string
          created_at: string
          id: string
          is_active: boolean
          is_mandatory: boolean
          updated_at: string
        }
        Insert: {
          clause_type_id: string
          code: string
          contract_type_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_mandatory?: boolean
          updated_at?: string
        }
        Update: {
          clause_type_id?: string
          code?: string
          contract_type_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_mandatory?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "legal_clause_templates_clause_type_id_fkey"
            columns: ["clause_type_id"]
            isOneToOne: false
            referencedRelation: "contract_clause_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "legal_clause_templates_contract_type_id_fkey"
            columns: ["contract_type_id"]
            isOneToOne: false
            referencedRelation: "contract_types"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_rules: {
        Row: {
          consequence_type: string
          created_at: string
          created_by: string | null
          description_ar: string | null
          description_fr: string | null
          domain: string
          effective_from: string | null
          effective_until: string | null
          id: string
          requires_professional_review: boolean
          rule_code: string
          rule_expression: Json
          source_id: string | null
          status: string
          title_ar: string | null
          title_fr: string
          updated_at: string
          version: number
        }
        Insert: {
          consequence_type?: string
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_fr?: string | null
          domain: string
          effective_from?: string | null
          effective_until?: string | null
          id?: string
          requires_professional_review?: boolean
          rule_code: string
          rule_expression?: Json
          source_id?: string | null
          status?: string
          title_ar?: string | null
          title_fr: string
          updated_at?: string
          version?: number
        }
        Update: {
          consequence_type?: string
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_fr?: string | null
          domain?: string
          effective_from?: string | null
          effective_until?: string | null
          id?: string
          requires_professional_review?: boolean
          rule_code?: string
          rule_expression?: Json
          source_id?: string | null
          status?: string
          title_ar?: string | null
          title_fr?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "legal_rules_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "legal_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_sources: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          jurisdiction: string
          notes: string | null
          reference_code: string
          source_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          jurisdiction: string
          notes?: string | null
          reference_code: string
          source_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          jurisdiction?: string
          notes?: string | null
          reference_code?: string
          source_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      message_attachments: {
        Row: {
          attachment_type_code: string
          created_at: string
          created_by_user_id: string
          duration_seconds: number | null
          file_size: number | null
          id: string
          message_id: string
          mime_type: string | null
          storage_path: string
        }
        Insert: {
          attachment_type_code: string
          created_at?: string
          created_by_user_id: string
          duration_seconds?: number | null
          file_size?: number | null
          id?: string
          message_id: string
          mime_type?: string | null
          storage_path: string
        }
        Update: {
          attachment_type_code?: string
          created_at?: string
          created_by_user_id?: string
          duration_seconds?: number | null
          file_size?: number | null
          id?: string
          message_id?: string
          mime_type?: string | null
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reads: {
        Row: {
          id: string
          message_id: string
          read_at: string
          user_id: string
        }
        Insert: {
          id?: string
          message_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          id?: string
          message_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reads_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reports: {
        Row: {
          created_at: string
          description_ar: string | null
          description_fr: string | null
          id: string
          message_id: string
          reason_code: string
          reported_by_user_id: string
          resolution_notes_ar: string | null
          resolution_notes_fr: string | null
          reviewed_at: string | null
          reviewed_by_user_id: string | null
          status_code: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          message_id: string
          reason_code: string
          reported_by_user_id: string
          resolution_notes_ar?: string | null
          resolution_notes_fr?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          message_id?: string
          reason_code?: string
          reported_by_user_id?: string
          resolution_notes_ar?: string | null
          resolution_notes_fr?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reports_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          audio_duration_seconds: number | null
          audio_mime_type: string | null
          audio_path: string | null
          conversation_id: string
          created_at: string
          deleted_at: string | null
          edited_at: string | null
          id: string
          message_type_code: string
          reply_to_message_id: string | null
          sender_user_id: string
          sent_at: string
          text_content: string | null
        }
        Insert: {
          audio_duration_seconds?: number | null
          audio_mime_type?: string | null
          audio_path?: string | null
          conversation_id: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          id?: string
          message_type_code?: string
          reply_to_message_id?: string | null
          sender_user_id: string
          sent_at?: string
          text_content?: string | null
        }
        Update: {
          audio_duration_seconds?: number | null
          audio_mime_type?: string | null
          audio_path?: string | null
          conversation_id?: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          id?: string
          message_type_code?: string
          reply_to_message_id?: string | null
          sender_user_id?: string
          sent_at?: string
          text_content?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_reply_to_message_id_fkey"
            columns: ["reply_to_message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_events: {
        Row: {
          channel_code: string | null
          created_at: string
          event_type_code: string
          id: string
          metadata: Json
          notification_id: string
          performed_by_user_id: string | null
          provider_reference: string | null
        }
        Insert: {
          channel_code?: string | null
          created_at?: string
          event_type_code: string
          id?: string
          metadata?: Json
          notification_id: string
          performed_by_user_id?: string | null
          provider_reference?: string | null
        }
        Update: {
          channel_code?: string | null
          created_at?: string
          event_type_code?: string
          id?: string
          metadata?: Json
          notification_id?: string
          performed_by_user_id?: string | null
          provider_reference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_events_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          audio_enabled: boolean
          created_at: string
          enabled: boolean
          id: string
          notification_type_code: string
          push_enabled: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          audio_enabled?: boolean
          created_at?: string
          enabled?: boolean
          id?: string
          notification_type_code: string
          push_enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          audio_enabled?: boolean
          created_at?: string
          enabled?: boolean
          id?: string
          notification_type_code?: string
          push_enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body_ar: string | null
          body_fr: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          is_read: boolean
          message_ar: string | null
          message_fr: string | null
          notification_type_code: string
          read_at: string | null
          related_appointment_id: string | null
          related_case_id: string | null
          related_document_id: string | null
          related_invoice_id: string | null
          related_payment_id: string | null
          related_property_sale_id: string | null
          related_service_request_id: string | null
          title_ar: string | null
          title_fr: string
          user_id: string
        }
        Insert: {
          body_ar?: string | null
          body_fr?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          is_read?: boolean
          message_ar?: string | null
          message_fr?: string | null
          notification_type_code: string
          read_at?: string | null
          related_appointment_id?: string | null
          related_case_id?: string | null
          related_document_id?: string | null
          related_invoice_id?: string | null
          related_payment_id?: string | null
          related_property_sale_id?: string | null
          related_service_request_id?: string | null
          title_ar?: string | null
          title_fr: string
          user_id: string
        }
        Update: {
          body_ar?: string | null
          body_fr?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          is_read?: boolean
          message_ar?: string | null
          message_fr?: string | null
          notification_type_code?: string
          read_at?: string | null
          related_appointment_id?: string | null
          related_case_id?: string | null
          related_document_id?: string | null
          related_invoice_id?: string | null
          related_payment_id?: string | null
          related_property_sale_id?: string | null
          related_service_request_id?: string | null
          title_ar?: string | null
          title_fr?: string
          user_id?: string
        }
        Relationships: []
      }
      otp_challenges: {
        Row: {
          attempts: number
          created_at: string
          document_signature_id: string
          expires_at: string
          id: string
          max_attempts: number
          otp_hash: string
          verified_at: string | null
        }
        Insert: {
          attempts?: number
          created_at?: string
          document_signature_id: string
          expires_at: string
          id?: string
          max_attempts?: number
          otp_hash: string
          verified_at?: string | null
        }
        Update: {
          attempts?: number
          created_at?: string
          document_signature_id?: string
          expires_at?: string
          id?: string
          max_attempts?: number
          otp_hash?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "otp_challenges_document_signature_id_fkey"
            columns: ["document_signature_id"]
            isOneToOne: false
            referencedRelation: "document_signatures"
            referencedColumns: ["id"]
          },
        ]
      }
      party_contacts: {
        Row: {
          case_party_id: string
          contact_type_code: string
          contact_value: string
          created_at: string
          id: string
          is_primary: boolean
          is_verified: boolean
          updated_at: string
          verified_at: string | null
        }
        Insert: {
          case_party_id: string
          contact_type_code: string
          contact_value: string
          created_at?: string
          id?: string
          is_primary?: boolean
          is_verified?: boolean
          updated_at?: string
          verified_at?: string | null
        }
        Update: {
          case_party_id?: string
          contact_type_code?: string
          contact_value?: string
          created_at?: string
          id?: string
          is_primary?: boolean
          is_verified?: boolean
          updated_at?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "party_contacts_case_party_id_fkey"
            columns: ["case_party_id"]
            isOneToOne: false
            referencedRelation: "case_parties"
            referencedColumns: ["id"]
          },
        ]
      }
      party_identity_details: {
        Row: {
          address_ar: string | null
          address_fr: string | null
          case_party_id: string
          city_code: string | null
          country_code: string | null
          created_at: string
          date_of_birth: string | null
          id: string
          identity_type_code: string | null
          nationality_code: string | null
          notes_ar: string | null
          notes_fr: string | null
          place_of_birth: string | null
          profession_code: string | null
          updated_at: string
        }
        Insert: {
          address_ar?: string | null
          address_fr?: string | null
          case_party_id: string
          city_code?: string | null
          country_code?: string | null
          created_at?: string
          date_of_birth?: string | null
          id?: string
          identity_type_code?: string | null
          nationality_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          place_of_birth?: string | null
          profession_code?: string | null
          updated_at?: string
        }
        Update: {
          address_ar?: string | null
          address_fr?: string | null
          case_party_id?: string
          city_code?: string | null
          country_code?: string | null
          created_at?: string
          date_of_birth?: string | null
          id?: string
          identity_type_code?: string | null
          nationality_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          place_of_birth?: string | null
          profession_code?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "party_identity_details_case_party_id_fkey"
            columns: ["case_party_id"]
            isOneToOne: true
            referencedRelation: "case_parties"
            referencedColumns: ["id"]
          },
        ]
      }
      party_types: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      payment_events: {
        Row: {
          amount: number | null
          created_at: string
          currency_code: string | null
          event_type_code: string
          id: string
          metadata: Json
          new_status_code: string | null
          notes_ar: string | null
          notes_fr: string | null
          old_status_code: string | null
          payment_id: string
          performed_by_user_id: string | null
          provider_reference: string | null
        }
        Insert: {
          amount?: number | null
          created_at?: string
          currency_code?: string | null
          event_type_code: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          payment_id: string
          performed_by_user_id?: string | null
          provider_reference?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string
          currency_code?: string | null
          event_type_code?: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          payment_id?: string
          performed_by_user_id?: string | null
          provider_reference?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_events_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_items: {
        Row: {
          created_at: string
          currency_code: string
          description_ar: string | null
          description_fr: string
          id: string
          item_type_code: string
          payment_id: string
          quantity: number
          total_amount: number
          unit_amount: number
        }
        Insert: {
          created_at?: string
          currency_code: string
          description_ar?: string | null
          description_fr: string
          id?: string
          item_type_code: string
          payment_id: string
          quantity?: number
          total_amount: number
          unit_amount: number
        }
        Update: {
          created_at?: string
          currency_code?: string
          description_ar?: string | null
          description_fr?: string
          id?: string
          item_type_code?: string
          payment_id?: string
          quantity?: number
          total_amount?: number
          unit_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "payment_items_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_refunds: {
        Row: {
          amount: number
          created_at: string
          currency_code: string
          id: string
          payment_id: string
          processed_at: string | null
          processed_by_user_id: string | null
          provider_reference: string | null
          reason_ar: string | null
          reason_fr: string | null
          status_code: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          currency_code: string
          id?: string
          payment_id: string
          processed_at?: string | null
          processed_by_user_id?: string | null
          provider_reference?: string | null
          reason_ar?: string | null
          reason_fr?: string | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency_code?: string
          id?: string
          payment_id?: string
          processed_at?: string | null
          processed_by_user_id?: string | null
          provider_reference?: string | null
          reason_ar?: string | null
          reason_fr?: string | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_refunds_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          case_id: string | null
          created_at: string
          currency_code: string
          description_ar: string | null
          description_fr: string | null
          id: string
          paid_at: string | null
          payer_user_id: string | null
          payment_method_code: string | null
          payment_provider_code: string | null
          property_sale_id: string | null
          provider_transaction_reference: string | null
          recipient_user_id: string | null
          service_request_id: string | null
          status_code: string
          updated_at: string
        }
        Insert: {
          amount: number
          case_id?: string | null
          created_at?: string
          currency_code: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          paid_at?: string | null
          payer_user_id?: string | null
          payment_method_code?: string | null
          payment_provider_code?: string | null
          property_sale_id?: string | null
          provider_transaction_reference?: string | null
          recipient_user_id?: string | null
          service_request_id?: string | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          case_id?: string | null
          created_at?: string
          currency_code?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          paid_at?: string | null
          payer_user_id?: string | null
          payment_method_code?: string | null
          payment_provider_code?: string | null
          property_sale_id?: string | null
          provider_transaction_reference?: string | null
          recipient_user_id?: string | null
          service_request_id?: string | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_property_sale_id_fkey"
            columns: ["property_sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_service_request_id_fkey"
            columns: ["service_request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      profession_services: {
        Row: {
          code: string
          created_at: string
          description_ar: string | null
          description_fr: string | null
          id: string
          is_active: boolean
          label_ar: string
          label_fr: string
          profession_id: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean
          label_ar: string
          label_fr: string
          profession_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean
          label_ar?: string
          label_fr?: string
          profession_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profession_services_profession_id_fkey"
            columns: ["profession_id"]
            isOneToOne: false
            referencedRelation: "professions"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_availability: {
        Row: {
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          is_available: boolean
          professional_profile_id: string
          start_time: string
          timezone: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          day_of_week: number
          end_time: string
          id?: string
          is_available?: boolean
          professional_profile_id: string
          start_time: string
          timezone?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_of_week?: number
          end_time?: string
          id?: string
          is_available?: boolean
          professional_profile_id?: string
          start_time?: string
          timezone?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_availability_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_profiles: {
        Row: {
          address: string | null
          address_ar: string | null
          address_fr: string | null
          business_name: string | null
          city_code: string | null
          commune: string | null
          country_code: string | null
          created_at: string
          description_ar: string | null
          description_fr: string | null
          display_name: string
          email: string | null
          id: string
          is_available: boolean | null
          license_number: string | null
          moughataa: string | null
          phone: string | null
          profession_code: string | null
          professional_role_code: string
          registration_number: string | null
          status_code: string
          updated_at: string
          user_id: string
          verification_date: string | null
          verification_reference: string | null
          verification_status: string
          verification_status_code: string | null
          verified_at: string | null
          verified_by_user_id: string | null
          wilaya: string | null
        }
        Insert: {
          address?: string | null
          address_ar?: string | null
          address_fr?: string | null
          business_name?: string | null
          city_code?: string | null
          commune?: string | null
          country_code?: string | null
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          display_name: string
          email?: string | null
          id?: string
          is_available?: boolean | null
          license_number?: string | null
          moughataa?: string | null
          phone?: string | null
          profession_code?: string | null
          professional_role_code: string
          registration_number?: string | null
          status_code?: string
          updated_at?: string
          user_id: string
          verification_date?: string | null
          verification_reference?: string | null
          verification_status?: string
          verification_status_code?: string | null
          verified_at?: string | null
          verified_by_user_id?: string | null
          wilaya?: string | null
        }
        Update: {
          address?: string | null
          address_ar?: string | null
          address_fr?: string | null
          business_name?: string | null
          city_code?: string | null
          commune?: string | null
          country_code?: string | null
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          display_name?: string
          email?: string | null
          id?: string
          is_available?: boolean | null
          license_number?: string | null
          moughataa?: string | null
          phone?: string | null
          profession_code?: string | null
          professional_role_code?: string
          registration_number?: string | null
          status_code?: string
          updated_at?: string
          user_id?: string
          verification_date?: string | null
          verification_reference?: string | null
          verification_status?: string
          verification_status_code?: string | null
          verified_at?: string | null
          verified_by_user_id?: string | null
          wilaya?: string | null
        }
        Relationships: []
      }
      professional_review_events: {
        Row: {
          created_at: string
          event_type_code: string
          id: string
          metadata: Json
          new_status_code: string | null
          notes_ar: string | null
          notes_fr: string | null
          old_status_code: string | null
          performed_by_user_id: string | null
          review_id: string
        }
        Insert: {
          created_at?: string
          event_type_code: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
          review_id: string
        }
        Update: {
          created_at?: string
          event_type_code?: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
          review_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_review_events_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "professional_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_review_replies: {
        Row: {
          author_user_id: string
          created_at: string
          id: string
          reply_text_ar: string | null
          reply_text_fr: string | null
          review_id: string
          status_code: string
          updated_at: string
        }
        Insert: {
          author_user_id: string
          created_at?: string
          id?: string
          reply_text_ar?: string | null
          reply_text_fr?: string | null
          review_id: string
          status_code?: string
          updated_at?: string
        }
        Update: {
          author_user_id?: string
          created_at?: string
          id?: string
          reply_text_ar?: string | null
          reply_text_fr?: string | null
          review_id?: string
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_review_replies_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "professional_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_review_scores: {
        Row: {
          created_at: string
          criterion_code: string
          id: string
          review_id: string
          score: number
        }
        Insert: {
          created_at?: string
          criterion_code: string
          id?: string
          review_id: string
          score: number
        }
        Update: {
          created_at?: string
          criterion_code?: string
          id?: string
          review_id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "professional_review_scores_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "professional_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_reviews: {
        Row: {
          appointment_id: string | null
          comment_ar: string | null
          comment_fr: string | null
          created_at: string
          id: string
          professional_profile_id: string
          rating: number
          reviewer_user_id: string
          service_request_id: string | null
          status_code: string
          title_ar: string | null
          title_fr: string | null
          updated_at: string
        }
        Insert: {
          appointment_id?: string | null
          comment_ar?: string | null
          comment_fr?: string | null
          created_at?: string
          id?: string
          professional_profile_id: string
          rating: number
          reviewer_user_id: string
          service_request_id?: string | null
          status_code?: string
          title_ar?: string | null
          title_fr?: string | null
          updated_at?: string
        }
        Update: {
          appointment_id?: string | null
          comment_ar?: string | null
          comment_fr?: string | null
          created_at?: string
          id?: string
          professional_profile_id?: string
          rating?: number
          reviewer_user_id?: string
          service_request_id?: string | null
          status_code?: string
          title_ar?: string | null
          title_fr?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_reviews_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_reviews_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_reviews_service_request_id_fkey"
            columns: ["service_request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_services: {
        Row: {
          created_at: string
          currency_code: string | null
          description_ar: string | null
          description_fr: string | null
          id: string
          is_active: boolean
          price_amount: number | null
          pricing_type_code: string | null
          profession_service_id: string
          professional_profile_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          currency_code?: string | null
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean
          price_amount?: number | null
          pricing_type_code?: string | null
          profession_service_id: string
          professional_profile_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency_code?: string | null
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean
          price_amount?: number | null
          pricing_type_code?: string | null
          profession_service_id?: string
          professional_profile_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_services_profession_service_id_fkey"
            columns: ["profession_service_id"]
            isOneToOne: false
            referencedRelation: "profession_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_services_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_time_off: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          professional_profile_id: string
          reason_ar: string | null
          reason_fr: string | null
          starts_at: string
        }
        Insert: {
          created_at?: string
          ends_at: string
          id?: string
          professional_profile_id: string
          reason_ar?: string | null
          reason_fr?: string | null
          starts_at: string
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          professional_profile_id?: string
          reason_ar?: string | null
          reason_fr?: string | null
          starts_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_time_off_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_validations: {
        Row: {
          comments_ar: string | null
          comments_fr: string | null
          created_at: string
          document_id: string | null
          id: string
          professional_name: string | null
          professional_reference: string | null
          professional_type_code: string
          professional_user_id: string | null
          sale_id: string
          updated_at: string
          validation_date: string | null
          validation_status: string
        }
        Insert: {
          comments_ar?: string | null
          comments_fr?: string | null
          created_at?: string
          document_id?: string | null
          id?: string
          professional_name?: string | null
          professional_reference?: string | null
          professional_type_code: string
          professional_user_id?: string | null
          sale_id: string
          updated_at?: string
          validation_date?: string | null
          validation_status?: string
        }
        Update: {
          comments_ar?: string | null
          comments_fr?: string | null
          created_at?: string
          document_id?: string | null
          id?: string
          professional_name?: string | null
          professional_reference?: string | null
          professional_type_code?: string
          professional_user_id?: string | null
          sale_id?: string
          updated_at?: string
          validation_date?: string | null
          validation_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_validations_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sale_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_validations_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "real_estate_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_wallet_transactions: {
        Row: {
          amount: number
          balance_after: number | null
          balance_before: number | null
          created_at: string
          currency_code: string
          description_ar: string | null
          description_fr: string | null
          id: string
          reference_id: string | null
          reference_type_code: string | null
          status_code: string
          transaction_type_code: string
          wallet_id: string
        }
        Insert: {
          amount: number
          balance_after?: number | null
          balance_before?: number | null
          created_at?: string
          currency_code: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          reference_id?: string | null
          reference_type_code?: string | null
          status_code?: string
          transaction_type_code: string
          wallet_id: string
        }
        Update: {
          amount?: number
          balance_after?: number | null
          balance_before?: number | null
          created_at?: string
          currency_code?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          reference_id?: string | null
          reference_type_code?: string | null
          status_code?: string
          transaction_type_code?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "professional_wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_wallets: {
        Row: {
          available_balance: number
          created_at: string
          currency_code: string
          id: string
          pending_balance: number
          professional_profile_id: string
          status_code: string
          total_earned: number
          total_withdrawn: number
          updated_at: string
        }
        Insert: {
          available_balance?: number
          created_at?: string
          currency_code: string
          id?: string
          pending_balance?: number
          professional_profile_id: string
          status_code?: string
          total_earned?: number
          total_withdrawn?: number
          updated_at?: string
        }
        Update: {
          available_balance?: number
          created_at?: string
          currency_code?: string
          id?: string
          pending_balance?: number
          professional_profile_id?: string
          status_code?: string
          total_earned?: number
          total_withdrawn?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_wallets_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_withdrawals: {
        Row: {
          amount: number
          currency_code: string
          destination_reference: string | null
          id: string
          metadata: Json
          payment_method_code: string
          processed_at: string | null
          processed_by_user_id: string | null
          rejection_reason_ar: string | null
          rejection_reason_fr: string | null
          requested_at: string
          status_code: string
          wallet_id: string
        }
        Insert: {
          amount: number
          currency_code: string
          destination_reference?: string | null
          id?: string
          metadata?: Json
          payment_method_code: string
          processed_at?: string | null
          processed_by_user_id?: string | null
          rejection_reason_ar?: string | null
          rejection_reason_fr?: string | null
          requested_at?: string
          status_code?: string
          wallet_id: string
        }
        Update: {
          amount?: number
          currency_code?: string
          destination_reference?: string | null
          id?: string
          metadata?: Json
          payment_method_code?: string
          processed_at?: string | null
          processed_by_user_id?: string | null
          rejection_reason_ar?: string | null
          rejection_reason_fr?: string | null
          requested_at?: string
          status_code?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_withdrawals_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "professional_wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      professions: {
        Row: {
          category_code: string | null
          code: string
          created_at: string
          description_ar: string | null
          description_fr: string | null
          id: string
          is_active: boolean
          label_ar: string
          label_fr: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          category_code?: string | null
          code: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean
          label_ar: string
          label_fr: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category_code?: string | null
          code?: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean
          label_ar?: string
          label_fr?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      property_inspection_items: {
        Row: {
          condition_code: string | null
          created_at: string
          currency_code: string | null
          description_ar: string | null
          description_fr: string | null
          element_name: string
          estimated_damage_amount: number | null
          id: string
          inspection_id: string
          room_or_area: string
        }
        Insert: {
          condition_code?: string | null
          created_at?: string
          currency_code?: string | null
          description_ar?: string | null
          description_fr?: string | null
          element_name: string
          estimated_damage_amount?: number | null
          id?: string
          inspection_id: string
          room_or_area: string
        }
        Update: {
          condition_code?: string | null
          created_at?: string
          currency_code?: string | null
          description_ar?: string | null
          description_fr?: string | null
          element_name?: string
          estimated_damage_amount?: number | null
          id?: string
          inspection_id?: string
          room_or_area?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_inspection_items_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "property_inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      property_inspections: {
        Row: {
          asset_id: string
          created_at: string
          general_condition_code: string | null
          id: string
          inspection_date: string
          inspection_type_code: string
          lease_id: string | null
          notes_ar: string | null
          notes_fr: string | null
          performed_by_user_id: string | null
          updated_at: string
        }
        Insert: {
          asset_id: string
          created_at?: string
          general_condition_code?: string | null
          id?: string
          inspection_date?: string
          inspection_type_code: string
          lease_id?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          performed_by_user_id?: string | null
          updated_at?: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          general_condition_code?: string | null
          id?: string
          inspection_date?: string
          inspection_type_code?: string
          lease_id?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          performed_by_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_inspections_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_inspections_lease_id_fkey"
            columns: ["lease_id"]
            isOneToOne: false
            referencedRelation: "lease_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      property_photos: {
        Row: {
          asset_id: string
          created_at: string
          display_order: number
          file_name: string | null
          file_size: number | null
          id: string
          is_primary: boolean
          mime_type: string | null
          storage_path: string
        }
        Insert: {
          asset_id: string
          created_at?: string
          display_order?: number
          file_name?: string | null
          file_size?: number | null
          id?: string
          is_primary?: boolean
          mime_type?: string | null
          storage_path: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          display_order?: number
          file_name?: string | null
          file_size?: number | null
          id?: string
          is_primary?: boolean
          mime_type?: string | null
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_photos_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      property_sale_deeds: {
        Row: {
          authorized_professional_profile_id: string | null
          created_at: string
          deed_number: string | null
          deed_type_code: string
          document_id: string | null
          drafter_user_id: string | null
          effective_date: string | null
          id: string
          notes_ar: string | null
          notes_fr: string | null
          property_sale_id: string
          signature_date: string | null
          updated_at: string
          verification_status_code: string
          verified_at: string | null
          verified_by_user_id: string | null
        }
        Insert: {
          authorized_professional_profile_id?: string | null
          created_at?: string
          deed_number?: string | null
          deed_type_code?: string
          document_id?: string | null
          drafter_user_id?: string | null
          effective_date?: string | null
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          property_sale_id: string
          signature_date?: string | null
          updated_at?: string
          verification_status_code?: string
          verified_at?: string | null
          verified_by_user_id?: string | null
        }
        Update: {
          authorized_professional_profile_id?: string | null
          created_at?: string
          deed_number?: string | null
          deed_type_code?: string
          document_id?: string | null
          drafter_user_id?: string | null
          effective_date?: string | null
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          property_sale_id?: string
          signature_date?: string | null
          updated_at?: string
          verification_status_code?: string
          verified_at?: string | null
          verified_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "property_sale_deeds_authorized_professional_profile_id_fkey"
            columns: ["authorized_professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_sale_deeds_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_sale_deeds_property_sale_id_fkey"
            columns: ["property_sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      property_sale_events: {
        Row: {
          created_at: string
          event_type_code: string
          id: string
          metadata: Json
          new_status_code: string | null
          notes_ar: string | null
          notes_fr: string | null
          old_status_code: string | null
          performed_by_user_id: string | null
          property_sale_id: string
        }
        Insert: {
          created_at?: string
          event_type_code: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
          property_sale_id: string
        }
        Update: {
          created_at?: string
          event_type_code?: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
          property_sale_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_sale_events_property_sale_id_fkey"
            columns: ["property_sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      property_sale_signatures: {
        Row: {
          created_at: string
          id: string
          notes_ar: string | null
          notes_fr: string | null
          property_sale_deed_id: string
          signature_method_code: string
          signature_reference: string | null
          signature_status_code: string
          signed_at: string | null
          signer_party_id: string | null
          signer_role_code: string
          signer_user_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          property_sale_deed_id: string
          signature_method_code?: string
          signature_reference?: string | null
          signature_status_code?: string
          signed_at?: string | null
          signer_party_id?: string | null
          signer_role_code: string
          signer_user_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          property_sale_deed_id?: string
          signature_method_code?: string
          signature_reference?: string | null
          signature_status_code?: string
          signed_at?: string | null
          signer_party_id?: string | null
          signer_role_code?: string
          signer_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_sale_signatures_property_sale_deed_id_fkey"
            columns: ["property_sale_deed_id"]
            isOneToOne: false
            referencedRelation: "property_sale_deeds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_sale_signatures_signer_party_id_fkey"
            columns: ["signer_party_id"]
            isOneToOne: false
            referencedRelation: "case_parties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_sales: {
        Row: {
          agreed_price: number | null
          agreement_date: string | null
          area_unit_code: string | null
          area_value: number | null
          asking_price: number | null
          asset_id: string
          buyer_party_id: string | null
          buyer_user_id: string | null
          cancellation_date: string | null
          cancellation_reason_ar: string | null
          cancellation_reason_fr: string | null
          case_id: string | null
          completion_date: string | null
          created_at: string
          created_by_user_id: string | null
          currency_code: string
          final_amount: number | null
          id: string
          location_ar: string | null
          location_fr: string | null
          notes_ar: string | null
          notes_fr: string | null
          property_reference: string | null
          property_type_code: string | null
          reservation_amount: number | null
          sale_date: string | null
          sale_description_ar: string | null
          sale_description_fr: string | null
          sale_price: number | null
          sale_reference: string | null
          sale_status_code: string | null
          sale_type_code: string
          seller_notes_ar: string | null
          seller_notes_fr: string | null
          seller_party_id: string | null
          seller_user_id: string
          signature_date: string | null
          status_code: string
          title_reference: string | null
          updated_at: string
        }
        Insert: {
          agreed_price?: number | null
          agreement_date?: string | null
          area_unit_code?: string | null
          area_value?: number | null
          asking_price?: number | null
          asset_id: string
          buyer_party_id?: string | null
          buyer_user_id?: string | null
          cancellation_date?: string | null
          cancellation_reason_ar?: string | null
          cancellation_reason_fr?: string | null
          case_id?: string | null
          completion_date?: string | null
          created_at?: string
          created_by_user_id?: string | null
          currency_code?: string
          final_amount?: number | null
          id?: string
          location_ar?: string | null
          location_fr?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          property_reference?: string | null
          property_type_code?: string | null
          reservation_amount?: number | null
          sale_date?: string | null
          sale_description_ar?: string | null
          sale_description_fr?: string | null
          sale_price?: number | null
          sale_reference?: string | null
          sale_status_code?: string | null
          sale_type_code: string
          seller_notes_ar?: string | null
          seller_notes_fr?: string | null
          seller_party_id?: string | null
          seller_user_id: string
          signature_date?: string | null
          status_code?: string
          title_reference?: string | null
          updated_at?: string
        }
        Update: {
          agreed_price?: number | null
          agreement_date?: string | null
          area_unit_code?: string | null
          area_value?: number | null
          asking_price?: number | null
          asset_id?: string
          buyer_party_id?: string | null
          buyer_user_id?: string | null
          cancellation_date?: string | null
          cancellation_reason_ar?: string | null
          cancellation_reason_fr?: string | null
          case_id?: string | null
          completion_date?: string | null
          created_at?: string
          created_by_user_id?: string | null
          currency_code?: string
          final_amount?: number | null
          id?: string
          location_ar?: string | null
          location_fr?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          property_reference?: string | null
          property_type_code?: string | null
          reservation_amount?: number | null
          sale_date?: string | null
          sale_description_ar?: string | null
          sale_description_fr?: string | null
          sale_price?: number | null
          sale_reference?: string | null
          sale_status_code?: string | null
          sale_type_code?: string
          seller_notes_ar?: string | null
          seller_notes_fr?: string | null
          seller_party_id?: string | null
          seller_user_id?: string
          signature_date?: string | null
          status_code?: string
          title_reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_sales_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      property_statuses: {
        Row: {
          code: string
          created_at: string
          id: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      property_types: {
        Row: {
          code: string
          created_at: string
          id: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      property_visit_participants: {
        Row: {
          attended: boolean
          created_at: string
          id: string
          participant_name: string
          participant_role_code: string
          phone: string | null
          professional_profile_id: string | null
          user_id: string | null
          visit_id: string
        }
        Insert: {
          attended?: boolean
          created_at?: string
          id?: string
          participant_name: string
          participant_role_code: string
          phone?: string | null
          professional_profile_id?: string | null
          user_id?: string | null
          visit_id: string
        }
        Update: {
          attended?: boolean
          created_at?: string
          id?: string
          participant_name?: string
          participant_role_code?: string
          phone?: string | null
          professional_profile_id?: string | null
          user_id?: string | null
          visit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_visit_participants_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_visit_participants_visit_id_fkey"
            columns: ["visit_id"]
            isOneToOne: false
            referencedRelation: "property_visits"
            referencedColumns: ["id"]
          },
        ]
      }
      property_visits: {
        Row: {
          asset_id: string
          assigned_samsar_profile_id: string | null
          cancelled_reason_ar: string | null
          cancelled_reason_fr: string | null
          created_at: string
          duration_minutes: number | null
          id: string
          location_notes: string | null
          notes_ar: string | null
          notes_fr: string | null
          organizer_user_id: string | null
          prospect_id: string | null
          result_code: string | null
          scheduled_at: string
          status_code: string
          updated_at: string
        }
        Insert: {
          asset_id: string
          assigned_samsar_profile_id?: string | null
          cancelled_reason_ar?: string | null
          cancelled_reason_fr?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          location_notes?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          organizer_user_id?: string | null
          prospect_id?: string | null
          result_code?: string | null
          scheduled_at: string
          status_code?: string
          updated_at?: string
        }
        Update: {
          asset_id?: string
          assigned_samsar_profile_id?: string | null
          cancelled_reason_ar?: string | null
          cancelled_reason_fr?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          location_notes?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          organizer_user_id?: string | null
          prospect_id?: string | null
          result_code?: string | null
          scheduled_at?: string
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_visits_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_visits_assigned_samsar_profile_id_fkey"
            columns: ["assigned_samsar_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_visits_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_activity_log: {
        Row: {
          activity_type_code: string
          actor_user_id: string | null
          created_at: string
          description_ar: string | null
          description_fr: string | null
          id: string
          metadata: Json
          new_status_code: string | null
          old_status_code: string | null
          prospect_id: string
        }
        Insert: {
          activity_type_code: string
          actor_user_id?: string | null
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          metadata?: Json
          new_status_code?: string | null
          old_status_code?: string | null
          prospect_id: string
        }
        Update: {
          activity_type_code?: string
          actor_user_id?: string | null
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          metadata?: Json
          new_status_code?: string | null
          old_status_code?: string | null
          prospect_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_activity_log_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_followups: {
        Row: {
          assigned_user_id: string | null
          completed_at: string | null
          created_at: string
          followup_type_code: string
          id: string
          notes_ar: string | null
          notes_fr: string | null
          prospect_id: string
          scheduled_at: string | null
          status_code: string
          subject: string | null
          updated_at: string
        }
        Insert: {
          assigned_user_id?: string | null
          completed_at?: string | null
          created_at?: string
          followup_type_code: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          prospect_id: string
          scheduled_at?: string | null
          status_code?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          assigned_user_id?: string | null
          completed_at?: string | null
          created_at?: string
          followup_type_code?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          prospect_id?: string
          scheduled_at?: string | null
          status_code?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_followups_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      prospect_property_interests: {
        Row: {
          asset_id: string | null
          created_at: string
          id: string
          interest_type_code: string
          notes_ar: string | null
          notes_fr: string | null
          prospect_id: string
        }
        Insert: {
          asset_id?: string | null
          created_at?: string
          id?: string
          interest_type_code: string
          notes_ar?: string | null
          notes_fr?: string | null
          prospect_id: string
        }
        Update: {
          asset_id?: string | null
          created_at?: string
          id?: string
          interest_type_code?: string
          notes_ar?: string | null
          notes_fr?: string | null
          prospect_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_property_interests_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospect_property_interests_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      prospects: {
        Row: {
          address: string | null
          assigned_user_id: string | null
          budget_max: number | null
          budget_min: number | null
          commune: string | null
          company_name: string | null
          converted_at: string | null
          converted_user_id: string | null
          country_code: string | null
          created_at: string
          currency_code: string | null
          email: string | null
          full_name: string
          id: string
          moughataa: string | null
          notes_ar: string | null
          notes_fr: string | null
          owner_user_id: string | null
          phone: string | null
          preferred_language: string | null
          prospect_type_code: string
          requirements_ar: string | null
          requirements_fr: string | null
          secondary_phone: string | null
          source_code: string | null
          status_code: string
          updated_at: string
          wilaya: string | null
        }
        Insert: {
          address?: string | null
          assigned_user_id?: string | null
          budget_max?: number | null
          budget_min?: number | null
          commune?: string | null
          company_name?: string | null
          converted_at?: string | null
          converted_user_id?: string | null
          country_code?: string | null
          created_at?: string
          currency_code?: string | null
          email?: string | null
          full_name: string
          id?: string
          moughataa?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          owner_user_id?: string | null
          phone?: string | null
          preferred_language?: string | null
          prospect_type_code: string
          requirements_ar?: string | null
          requirements_fr?: string | null
          secondary_phone?: string | null
          source_code?: string | null
          status_code?: string
          updated_at?: string
          wilaya?: string | null
        }
        Update: {
          address?: string | null
          assigned_user_id?: string | null
          budget_max?: number | null
          budget_min?: number | null
          commune?: string | null
          company_name?: string | null
          converted_at?: string | null
          converted_user_id?: string | null
          country_code?: string | null
          created_at?: string
          currency_code?: string | null
          email?: string | null
          full_name?: string
          id?: string
          moughataa?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          owner_user_id?: string | null
          phone?: string | null
          preferred_language?: string | null
          prospect_type_code?: string
          requirements_ar?: string | null
          requirements_fr?: string | null
          secondary_phone?: string | null
          source_code?: string | null
          status_code?: string
          updated_at?: string
          wilaya?: string | null
        }
        Relationships: []
      }
      real_estate_assets: {
        Row: {
          address: string | null
          area: number | null
          area_unit: string | null
          asset_type_code: string
          cadastral_reference: string | null
          commune: string | null
          country_code: string
          created_at: string
          description_ar: string | null
          description_fr: string | null
          id: string
          land_title_number: string | null
          latitude: number | null
          longitude: number | null
          moughataa: string | null
          occupation_permit_number: string | null
          owner_user_id: string | null
          ownership_status_code: string | null
          property_reference: string | null
          status_code: string
          title: string | null
          updated_at: string
          wilaya: string | null
        }
        Insert: {
          address?: string | null
          area?: number | null
          area_unit?: string | null
          asset_type_code: string
          cadastral_reference?: string | null
          commune?: string | null
          country_code?: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          land_title_number?: string | null
          latitude?: number | null
          longitude?: number | null
          moughataa?: string | null
          occupation_permit_number?: string | null
          owner_user_id?: string | null
          ownership_status_code?: string | null
          property_reference?: string | null
          status_code?: string
          title?: string | null
          updated_at?: string
          wilaya?: string | null
        }
        Update: {
          address?: string | null
          area?: number | null
          area_unit?: string | null
          asset_type_code?: string
          cadastral_reference?: string | null
          commune?: string | null
          country_code?: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          land_title_number?: string | null
          latitude?: number | null
          longitude?: number | null
          moughataa?: string | null
          occupation_permit_number?: string | null
          owner_user_id?: string | null
          ownership_status_code?: string | null
          property_reference?: string | null
          status_code?: string
          title?: string | null
          updated_at?: string
          wilaya?: string | null
        }
        Relationships: []
      }
      real_estate_mandates: {
        Row: {
          asset_id: string | null
          commission_currency: string | null
          commission_type_code: string | null
          commission_value: number | null
          created_at: string
          end_date: string | null
          exclusive: boolean
          id: string
          mandate_type_code: string
          owner_user_id: string
          professional_profile_id: string
          start_date: string | null
          status_code: string
          terms_ar: string | null
          terms_fr: string | null
          updated_at: string
        }
        Insert: {
          asset_id?: string | null
          commission_currency?: string | null
          commission_type_code?: string | null
          commission_value?: number | null
          created_at?: string
          end_date?: string | null
          exclusive?: boolean
          id?: string
          mandate_type_code: string
          owner_user_id: string
          professional_profile_id: string
          start_date?: string | null
          status_code?: string
          terms_ar?: string | null
          terms_fr?: string | null
          updated_at?: string
        }
        Update: {
          asset_id?: string | null
          commission_currency?: string | null
          commission_type_code?: string | null
          commission_value?: number | null
          created_at?: string
          end_date?: string | null
          exclusive?: boolean
          id?: string
          mandate_type_code?: string
          owner_user_id?: string
          professional_profile_id?: string
          start_date?: string | null
          status_code?: string
          terms_ar?: string | null
          terms_fr?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "real_estate_mandates_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "real_estate_mandates_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      real_estate_sales: {
        Row: {
          agreed_price: number | null
          asking_price: number | null
          asset_id: string | null
          assigned_professional_user_id: string | null
          created_at: string
          currency_code: string
          id: string
          intended_completion_date: string | null
          legal_review_status: string
          notes_ar: string | null
          notes_fr: string | null
          professional_review_required: boolean
          professional_review_status: string
          reservation_amount: number | null
          sale_date: string | null
          sale_type_code: string
          seller_user_id: string | null
          status_code: string
          updated_at: string
        }
        Insert: {
          agreed_price?: number | null
          asking_price?: number | null
          asset_id?: string | null
          assigned_professional_user_id?: string | null
          created_at?: string
          currency_code?: string
          id?: string
          intended_completion_date?: string | null
          legal_review_status?: string
          notes_ar?: string | null
          notes_fr?: string | null
          professional_review_required?: boolean
          professional_review_status?: string
          reservation_amount?: number | null
          sale_date?: string | null
          sale_type_code: string
          seller_user_id?: string | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          agreed_price?: number | null
          asking_price?: number | null
          asset_id?: string | null
          assigned_professional_user_id?: string | null
          created_at?: string
          currency_code?: string
          id?: string
          intended_completion_date?: string | null
          legal_review_status?: string
          notes_ar?: string | null
          notes_fr?: string | null
          professional_review_required?: boolean
          professional_review_status?: string
          reservation_amount?: number | null
          sale_date?: string | null
          sale_type_code?: string
          seller_user_id?: string | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "real_estate_sales_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      reference_values: {
        Row: {
          category: string
          code: string
          created_at: string
          description_ar: string | null
          description_fr: string | null
          id: string
          is_active: boolean
          label_ar: string
          label_fr: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          category: string
          code: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean
          label_ar: string
          label_fr: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: string
          code?: string
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean
          label_ar?: string
          label_fr?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      rent_due_dates: {
        Row: {
          charges_amount: number
          created_at: string
          currency_code: string
          due_date: string
          id: string
          lease_id: string
          notes_ar: string | null
          notes_fr: string | null
          paid_amount: number
          paid_at: string | null
          remaining_amount: number
          rent_amount: number
          status_code: string
          total_amount: number
          updated_at: string
        }
        Insert: {
          charges_amount?: number
          created_at?: string
          currency_code?: string
          due_date: string
          id?: string
          lease_id: string
          notes_ar?: string | null
          notes_fr?: string | null
          paid_amount?: number
          paid_at?: string | null
          remaining_amount?: number
          rent_amount: number
          status_code?: string
          total_amount: number
          updated_at?: string
        }
        Update: {
          charges_amount?: number
          created_at?: string
          currency_code?: string
          due_date?: string
          id?: string
          lease_id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          paid_amount?: number
          paid_at?: string | null
          remaining_amount?: number
          rent_amount?: number
          status_code?: string
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rent_due_dates_lease_id_fkey"
            columns: ["lease_id"]
            isOneToOne: false
            referencedRelation: "lease_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      rent_payments: {
        Row: {
          amount: number
          created_at: string
          currency_code: string
          due_date_id: string | null
          id: string
          lease_id: string
          notes_ar: string | null
          notes_fr: string | null
          paid_at: string | null
          payer_user_id: string | null
          payment_method_code: string
          payment_reference: string | null
          status_code: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          currency_code?: string
          due_date_id?: string | null
          id?: string
          lease_id: string
          notes_ar?: string | null
          notes_fr?: string | null
          paid_at?: string | null
          payer_user_id?: string | null
          payment_method_code: string
          payment_reference?: string | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency_code?: string
          due_date_id?: string | null
          id?: string
          lease_id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          paid_at?: string | null
          payer_user_id?: string | null
          payment_method_code?: string
          payment_reference?: string | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rent_payments_due_date_id_fkey"
            columns: ["due_date_id"]
            isOneToOne: false
            referencedRelation: "rent_due_dates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rent_payments_lease_id_fkey"
            columns: ["lease_id"]
            isOneToOne: false
            referencedRelation: "lease_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_applications: {
        Row: {
          applicant_user_id: string | null
          application_status_code: string
          asset_id: string
          created_at: string
          currency_code: string
          id: string
          notes_ar: string | null
          notes_fr: string | null
          proposed_duration_months: number | null
          proposed_rent: number | null
          proposed_start_date: string | null
          prospect_id: string | null
          rejection_reason_ar: string | null
          rejection_reason_fr: string | null
          reviewed_at: string | null
          reviewed_by_user_id: string | null
          submitted_at: string | null
          submitted_by_user_id: string | null
          updated_at: string
        }
        Insert: {
          applicant_user_id?: string | null
          application_status_code?: string
          asset_id: string
          created_at?: string
          currency_code?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          proposed_duration_months?: number | null
          proposed_rent?: number | null
          proposed_start_date?: string | null
          prospect_id?: string | null
          rejection_reason_ar?: string | null
          rejection_reason_fr?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          submitted_at?: string | null
          submitted_by_user_id?: string | null
          updated_at?: string
        }
        Update: {
          applicant_user_id?: string | null
          application_status_code?: string
          asset_id?: string
          created_at?: string
          currency_code?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          proposed_duration_months?: number | null
          proposed_rent?: number | null
          proposed_start_date?: string | null
          prospect_id?: string | null
          rejection_reason_ar?: string | null
          rejection_reason_fr?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          submitted_at?: string | null
          submitted_by_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rental_applications_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "real_estate_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rental_applications_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_payment_incidents: {
        Row: {
          amount_due: number | null
          amount_paid: number | null
          created_at: string
          detected_at: string
          due_date_id: string | null
          id: string
          incident_type_code: string
          lease_id: string
          notes_ar: string | null
          notes_fr: string | null
          remaining_amount: number | null
          resolved_at: string | null
          status_code: string
          updated_at: string
        }
        Insert: {
          amount_due?: number | null
          amount_paid?: number | null
          created_at?: string
          detected_at?: string
          due_date_id?: string | null
          id?: string
          incident_type_code: string
          lease_id: string
          notes_ar?: string | null
          notes_fr?: string | null
          remaining_amount?: number | null
          resolved_at?: string | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          amount_due?: number | null
          amount_paid?: number | null
          created_at?: string
          detected_at?: string
          due_date_id?: string | null
          id?: string
          incident_type_code?: string
          lease_id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          remaining_amount?: number | null
          resolved_at?: string | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rental_payment_incidents_due_date_id_fkey"
            columns: ["due_date_id"]
            isOneToOne: false
            referencedRelation: "rent_due_dates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rental_payment_incidents_lease_id_fkey"
            columns: ["lease_id"]
            isOneToOne: false
            referencedRelation: "lease_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_completion_records: {
        Row: {
          completed_by_user_id: string | null
          completion_date: string | null
          completion_status_code: string
          created_at: string
          deed_id: string | null
          id: string
          notes_ar: string | null
          notes_fr: string | null
          sale_id: string
          transfer_reference: string | null
          updated_at: string
        }
        Insert: {
          completed_by_user_id?: string | null
          completion_date?: string | null
          completion_status_code?: string
          created_at?: string
          deed_id?: string | null
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          sale_id: string
          transfer_reference?: string | null
          updated_at?: string
        }
        Update: {
          completed_by_user_id?: string | null
          completion_date?: string | null
          completion_status_code?: string
          created_at?: string
          deed_id?: string | null
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          sale_id?: string
          transfer_reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sale_completion_records_deed_id_fkey"
            columns: ["deed_id"]
            isOneToOne: false
            referencedRelation: "sale_deeds"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_completion_records_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: true
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_deeds: {
        Row: {
          created_at: string
          deed_reference: string | null
          deed_type_code: string
          document_id: string | null
          effective_at: string | null
          id: string
          legal_intervention_id: string | null
          notes_ar: string | null
          notes_fr: string | null
          prepared_at: string | null
          sale_id: string
          signed_at: string | null
          status_code: string
          updated_at: string
          version_number: number
        }
        Insert: {
          created_at?: string
          deed_reference?: string | null
          deed_type_code: string
          document_id?: string | null
          effective_at?: string | null
          id?: string
          legal_intervention_id?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          prepared_at?: string | null
          sale_id: string
          signed_at?: string | null
          status_code?: string
          updated_at?: string
          version_number?: number
        }
        Update: {
          created_at?: string
          deed_reference?: string | null
          deed_type_code?: string
          document_id?: string | null
          effective_at?: string | null
          id?: string
          legal_intervention_id?: string | null
          notes_ar?: string | null
          notes_fr?: string | null
          prepared_at?: string | null
          sale_id?: string
          signed_at?: string | null
          status_code?: string
          updated_at?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "sale_deeds_legal_intervention_id_fkey"
            columns: ["legal_intervention_id"]
            isOneToOne: false
            referencedRelation: "sale_legal_interventions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_deeds_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_document_reviews: {
        Row: {
          created_at: string
          document_type_code: string
          id: string
          notes_ar: string | null
          notes_fr: string | null
          rejection_reason_ar: string | null
          rejection_reason_fr: string | null
          reviewed_at: string | null
          reviewed_by_user_id: string | null
          sale_id: string
          status_code: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          document_type_code: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          rejection_reason_ar?: string | null
          rejection_reason_fr?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          sale_id: string
          status_code?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          document_type_code?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          rejection_reason_ar?: string | null
          rejection_reason_fr?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          sale_id?: string
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sale_document_reviews_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_documents: {
        Row: {
          created_at: string
          document_type_code: string
          file_size: number | null
          id: string
          is_final: boolean
          is_signed: boolean
          issued_by_user_id: string | null
          mime_type: string | null
          sale_id: string
          sha256_hash: string | null
          storage_path: string | null
          title_ar: string | null
          title_fr: string
          version: number
        }
        Insert: {
          created_at?: string
          document_type_code: string
          file_size?: number | null
          id?: string
          is_final?: boolean
          is_signed?: boolean
          issued_by_user_id?: string | null
          mime_type?: string | null
          sale_id: string
          sha256_hash?: string | null
          storage_path?: string | null
          title_ar?: string | null
          title_fr: string
          version?: number
        }
        Update: {
          created_at?: string
          document_type_code?: string
          file_size?: number | null
          id?: string
          is_final?: boolean
          is_signed?: boolean
          issued_by_user_id?: string | null
          mime_type?: string | null
          sale_id?: string
          sha256_hash?: string | null
          storage_path?: string | null
          title_ar?: string | null
          title_fr?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "sale_documents_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "real_estate_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_legal_interventions: {
        Row: {
          accepted_at: string | null
          completed_at: string | null
          created_at: string
          id: string
          intervention_type_code: string
          notes_ar: string | null
          notes_fr: string | null
          professional_profile_id: string
          professional_role_code: string
          reference_number: string | null
          requested_at: string
          sale_id: string
          status_code: string
          updated_at: string
        }
        Insert: {
          accepted_at?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          intervention_type_code: string
          notes_ar?: string | null
          notes_fr?: string | null
          professional_profile_id: string
          professional_role_code: string
          reference_number?: string | null
          requested_at?: string
          sale_id: string
          status_code?: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          intervention_type_code?: string
          notes_ar?: string | null
          notes_fr?: string | null
          professional_profile_id?: string
          professional_role_code?: string
          reference_number?: string | null
          requested_at?: string
          sale_id?: string
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sale_legal_interventions_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_legal_interventions_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_negotiations: {
        Row: {
          created_at: string
          currency_code: string
          id: string
          initiated_by_user_id: string | null
          proposal_date: string
          proposed_price: number | null
          responded_at: string | null
          response_notes_ar: string | null
          response_notes_fr: string | null
          sale_id: string
          status_code: string
          terms_ar: string | null
          terms_fr: string | null
        }
        Insert: {
          created_at?: string
          currency_code?: string
          id?: string
          initiated_by_user_id?: string | null
          proposal_date?: string
          proposed_price?: number | null
          responded_at?: string | null
          response_notes_ar?: string | null
          response_notes_fr?: string | null
          sale_id: string
          status_code?: string
          terms_ar?: string | null
          terms_fr?: string | null
        }
        Update: {
          created_at?: string
          currency_code?: string
          id?: string
          initiated_by_user_id?: string | null
          proposal_date?: string
          proposed_price?: number | null
          responded_at?: string | null
          response_notes_ar?: string | null
          response_notes_fr?: string | null
          sale_id?: string
          status_code?: string
          terms_ar?: string | null
          terms_fr?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_negotiations_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_offers: {
        Row: {
          amount: number
          buyer_name: string | null
          buyer_phone: string | null
          buyer_user_id: string | null
          conditions_ar: string | null
          conditions_fr: string | null
          created_at: string
          currency_code: string
          id: string
          offer_date: string
          responded_at: string | null
          response_notes_ar: string | null
          response_notes_fr: string | null
          sale_id: string
          status_code: string
          updated_at: string
          validity_until: string | null
        }
        Insert: {
          amount: number
          buyer_name?: string | null
          buyer_phone?: string | null
          buyer_user_id?: string | null
          conditions_ar?: string | null
          conditions_fr?: string | null
          created_at?: string
          currency_code?: string
          id?: string
          offer_date?: string
          responded_at?: string | null
          response_notes_ar?: string | null
          response_notes_fr?: string | null
          sale_id: string
          status_code?: string
          updated_at?: string
          validity_until?: string | null
        }
        Update: {
          amount?: number
          buyer_name?: string | null
          buyer_phone?: string | null
          buyer_user_id?: string | null
          conditions_ar?: string | null
          conditions_fr?: string | null
          created_at?: string
          currency_code?: string
          id?: string
          offer_date?: string
          responded_at?: string | null
          response_notes_ar?: string | null
          response_notes_fr?: string | null
          sale_id?: string
          status_code?: string
          updated_at?: string
          validity_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_offers_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_parties: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          identity_document_number: string | null
          identity_document_type: string | null
          identity_verification_method: string | null
          identity_verified: boolean
          identity_verified_at: string | null
          nationality: string | null
          party_role_code: string
          phone: string | null
          represented_by_user_id: string | null
          sale_id: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          identity_document_number?: string | null
          identity_document_type?: string | null
          identity_verification_method?: string | null
          identity_verified?: boolean
          identity_verified_at?: string | null
          nationality?: string | null
          party_role_code: string
          phone?: string | null
          represented_by_user_id?: string | null
          sale_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          identity_document_number?: string | null
          identity_document_type?: string | null
          identity_verification_method?: string | null
          identity_verified?: boolean
          identity_verified_at?: string | null
          nationality?: string | null
          party_role_code?: string
          phone?: string | null
          represented_by_user_id?: string | null
          sale_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_parties_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "real_estate_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_payments: {
        Row: {
          amount: number
          created_at: string
          currency_code: string
          id: string
          notes_ar: string | null
          notes_fr: string | null
          paid_at: string | null
          payee_user_id: string | null
          payer_user_id: string | null
          payment_method_code: string
          payment_reference: string | null
          payment_type_code: string
          sale_id: string
          status_code: string
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          currency_code?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          paid_at?: string | null
          payee_user_id?: string | null
          payer_user_id?: string | null
          payment_method_code: string
          payment_reference?: string | null
          payment_type_code: string
          sale_id: string
          status_code?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency_code?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          paid_at?: string | null
          payee_user_id?: string | null
          payer_user_id?: string | null
          payment_method_code?: string
          payment_reference?: string | null
          payment_type_code?: string
          sale_id?: string
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sale_payments_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_signatures: {
        Row: {
          created_at: string
          deed_id: string
          id: string
          notes_ar: string | null
          notes_fr: string | null
          requested_at: string
          signature_method_code: string
          signature_reference: string | null
          signed_at: string | null
          signer_name: string
          signer_role_code: string
          signer_user_id: string | null
          status_code: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          deed_id: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          requested_at?: string
          signature_method_code: string
          signature_reference?: string | null
          signed_at?: string | null
          signer_name: string
          signer_role_code: string
          signer_user_id?: string | null
          status_code?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deed_id?: string
          id?: string
          notes_ar?: string | null
          notes_fr?: string | null
          requested_at?: string
          signature_method_code?: string
          signature_reference?: string | null
          signed_at?: string | null
          signer_name?: string
          signer_role_code?: string
          signer_user_id?: string | null
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sale_signatures_deed_id_fkey"
            columns: ["deed_id"]
            isOneToOne: false
            referencedRelation: "sale_deeds"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_search_alerts: {
        Row: {
          created_at: string
          delivered_at: string | null
          delivery_status_code: string
          id: string
          matched_record_id: string | null
          matched_type_code: string | null
          notification_id: string | null
          saved_search_id: string
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          delivery_status_code?: string
          id?: string
          matched_record_id?: string | null
          matched_type_code?: string | null
          notification_id?: string | null
          saved_search_id: string
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          delivery_status_code?: string
          id?: string
          matched_record_id?: string | null
          matched_type_code?: string | null
          notification_id?: string | null
          saved_search_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_search_alerts_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_search_alerts_saved_search_id_fkey"
            columns: ["saved_search_id"]
            isOneToOne: false
            referencedRelation: "saved_searches"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_searches: {
        Row: {
          alerts_enabled: boolean
          created_at: string
          filters: Json
          id: string
          latitude: number | null
          location_text: string | null
          longitude: number | null
          name: string
          radius_km: number | null
          search_query: string | null
          search_type_code: string
          updated_at: string
          user_id: string
        }
        Insert: {
          alerts_enabled?: boolean
          created_at?: string
          filters?: Json
          id?: string
          latitude?: number | null
          location_text?: string | null
          longitude?: number | null
          name: string
          radius_km?: number | null
          search_query?: string | null
          search_type_code: string
          updated_at?: string
          user_id: string
        }
        Update: {
          alerts_enabled?: boolean
          created_at?: string
          filters?: Json
          id?: string
          latitude?: number | null
          location_text?: string | null
          longitude?: number | null
          name?: string
          radius_km?: number | null
          search_query?: string | null
          search_type_code?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      service_request_events: {
        Row: {
          created_at: string
          description_ar: string | null
          description_fr: string | null
          event_type_code: string
          id: string
          metadata: Json
          performed_by_user_id: string | null
          service_request_id: string
        }
        Insert: {
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          event_type_code: string
          id?: string
          metadata?: Json
          performed_by_user_id?: string | null
          service_request_id: string
        }
        Update: {
          created_at?: string
          description_ar?: string | null
          description_fr?: string | null
          event_type_code?: string
          id?: string
          metadata?: Json
          performed_by_user_id?: string | null
          service_request_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_request_events_service_request_id_fkey"
            columns: ["service_request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      service_request_offers: {
        Row: {
          created_at: string
          currency_code: string | null
          estimated_duration_minutes: number | null
          id: string
          message_ar: string | null
          message_fr: string | null
          professional_profile_id: string
          proposed_amount: number | null
          responded_at: string | null
          service_request_id: string
          status_code: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          currency_code?: string | null
          estimated_duration_minutes?: number | null
          id?: string
          message_ar?: string | null
          message_fr?: string | null
          professional_profile_id: string
          proposed_amount?: number | null
          responded_at?: string | null
          service_request_id: string
          status_code?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency_code?: string | null
          estimated_duration_minutes?: number | null
          id?: string
          message_ar?: string | null
          message_fr?: string | null
          professional_profile_id?: string
          proposed_amount?: number | null
          responded_at?: string | null
          service_request_id?: string
          status_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_request_offers_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_request_offers_service_request_id_fkey"
            columns: ["service_request_id"]
            isOneToOne: false
            referencedRelation: "service_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      service_requests: {
        Row: {
          address_ar: string | null
          address_fr: string | null
          budget_amount: number | null
          case_id: string | null
          city_code: string | null
          created_at: string
          currency_code: string | null
          description_ar: string | null
          description_fr: string | null
          id: string
          preferred_date: string | null
          preferred_time_end: string | null
          preferred_time_start: string | null
          pricing_type_code: string | null
          profession_id: string | null
          profession_service_id: string | null
          requester_user_id: string
          status_code: string
          title_ar: string | null
          title_fr: string
          updated_at: string
        }
        Insert: {
          address_ar?: string | null
          address_fr?: string | null
          budget_amount?: number | null
          case_id?: string | null
          city_code?: string | null
          created_at?: string
          currency_code?: string | null
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          preferred_date?: string | null
          preferred_time_end?: string | null
          preferred_time_start?: string | null
          pricing_type_code?: string | null
          profession_id?: string | null
          profession_service_id?: string | null
          requester_user_id: string
          status_code?: string
          title_ar?: string | null
          title_fr: string
          updated_at?: string
        }
        Update: {
          address_ar?: string | null
          address_fr?: string | null
          budget_amount?: number | null
          case_id?: string | null
          city_code?: string | null
          created_at?: string
          currency_code?: string | null
          description_ar?: string | null
          description_fr?: string | null
          id?: string
          preferred_date?: string | null
          preferred_time_end?: string | null
          preferred_time_start?: string | null
          pricing_type_code?: string | null
          profession_id?: string | null
          profession_service_id?: string | null
          requester_user_id?: string
          status_code?: string
          title_ar?: string | null
          title_fr?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_requests_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_requests_profession_id_fkey"
            columns: ["profession_id"]
            isOneToOne: false
            referencedRelation: "professions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_requests_profession_service_id_fkey"
            columns: ["profession_service_id"]
            isOneToOne: false
            referencedRelation: "profession_services"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_events: {
        Row: {
          created_at: string
          event_type_code: string
          id: string
          metadata: Json
          new_status_code: string | null
          old_status_code: string | null
          performed_by_user_id: string | null
          subscription_id: string
        }
        Insert: {
          created_at?: string
          event_type_code: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
          subscription_id: string
        }
        Update: {
          created_at?: string
          event_type_code?: string
          id?: string
          metadata?: Json
          new_status_code?: string | null
          old_status_code?: string | null
          performed_by_user_id?: string | null
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_events_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "company_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_payments: {
        Row: {
          amount: number
          billing_period_end: string | null
          billing_period_start: string | null
          created_at: string
          currency_code: string
          id: string
          payment_id: string | null
          status_code: string
          subscription_id: string
        }
        Insert: {
          amount: number
          billing_period_end?: string | null
          billing_period_start?: string | null
          created_at?: string
          currency_code: string
          id?: string
          payment_id?: string | null
          status_code?: string
          subscription_id: string
        }
        Update: {
          amount?: number
          billing_period_end?: string | null
          billing_period_start?: string | null
          created_at?: string
          currency_code?: string
          id?: string
          payment_id?: string | null
          status_code?: string
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_payments_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscription_payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "company_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_plans: {
        Row: {
          code: string
          created_at: string
          currency_code: string
          description_ar: string | null
          description_fr: string | null
          features: Json
          id: string
          is_active: boolean
          max_invoices: number | null
          max_products: number | null
          max_storage_mb: number | null
          max_users: number | null
          monthly_price: number
          name_ar: string | null
          name_fr: string
          sort_order: number
          updated_at: string
          yearly_price: number
        }
        Insert: {
          code: string
          created_at?: string
          currency_code: string
          description_ar?: string | null
          description_fr?: string | null
          features?: Json
          id?: string
          is_active?: boolean
          max_invoices?: number | null
          max_products?: number | null
          max_storage_mb?: number | null
          max_users?: number | null
          monthly_price?: number
          name_ar?: string | null
          name_fr: string
          sort_order?: number
          updated_at?: string
          yearly_price?: number
        }
        Update: {
          code?: string
          created_at?: string
          currency_code?: string
          description_ar?: string | null
          description_fr?: string | null
          features?: Json
          id?: string
          is_active?: boolean
          max_invoices?: number | null
          max_products?: number | null
          max_storage_mb?: number | null
          max_users?: number | null
          monthly_price?: number
          name_ar?: string | null
          name_fr?: string
          sort_order?: number
          updated_at?: string
          yearly_price?: number
        }
        Relationships: []
      }
      technician_service_areas: {
        Row: {
          commune: string | null
          created_at: string
          id: string
          moughataa: string | null
          professional_profile_id: string
          wilaya: string | null
        }
        Insert: {
          commune?: string | null
          created_at?: string
          id?: string
          moughataa?: string | null
          professional_profile_id: string
          wilaya?: string | null
        }
        Update: {
          commune?: string | null
          created_at?: string
          id?: string
          moughataa?: string | null
          professional_profile_id?: string
          wilaya?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "technician_service_areas_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      technician_specialties: {
        Row: {
          created_at: string
          id: string
          is_primary: boolean
          professional_profile_id: string
          specialty_code: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_primary?: boolean
          professional_profile_id: string
          specialty_code: string
        }
        Update: {
          created_at?: string
          id?: string
          is_primary?: boolean
          professional_profile_id?: string
          specialty_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "technician_specialties_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_favorites: {
        Row: {
          created_at: string
          favorite_type_code: string
          id: string
          professional_profile_id: string | null
          property_sale_id: string | null
          service_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          favorite_type_code?: string
          id?: string
          professional_profile_id?: string | null
          property_sale_id?: string | null
          service_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          favorite_type_code?: string
          id?: string
          professional_profile_id?: string | null
          property_sale_id?: string | null
          service_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_favorites_professional_profile_id_fkey"
            columns: ["professional_profile_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorites_property_sale_id_fkey"
            columns: ["property_sale_id"]
            isOneToOne: false
            referencedRelation: "property_sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_favorites_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "profession_services"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notification_settings: {
        Row: {
          audio_enabled: boolean
          created_at: string
          email_enabled: boolean
          language_code: string
          push_enabled: boolean
          quiet_hours_enabled: boolean
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          sms_enabled: boolean
          timezone: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          audio_enabled?: boolean
          created_at?: string
          email_enabled?: boolean
          language_code?: string
          push_enabled?: boolean
          quiet_hours_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          sms_enabled?: boolean
          timezone?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          audio_enabled?: boolean
          created_at?: string
          email_enabled?: boolean
          language_code?: string
          push_enabled?: boolean
          quiet_hours_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          sms_enabled?: boolean
          timezone?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          avatar_path: string | null
          created_at: string
          display_name: string | null
          first_name: string | null
          is_active: boolean
          last_name: string | null
          phone: string | null
          preferred_language_code: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_path?: string | null
          created_at?: string
          display_name?: string | null
          first_name?: string | null
          is_active?: boolean
          last_name?: string | null
          phone?: string | null
          preferred_language_code?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_path?: string | null
          created_at?: string
          display_name?: string | null
          first_name?: string | null
          is_active?: boolean
          last_name?: string | null
          phone?: string | null
          preferred_language_code?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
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
    Enums: {},
  },
} as const
