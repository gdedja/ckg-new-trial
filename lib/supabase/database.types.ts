/**
 * Supabase schema types for Ops Triage (CGK trial shape).
 * Regenerate with `supabase gen types` when the schema diverges.
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      requests: {
        Row: {
          id: string;
          title: string;
          requester: string | null;
          category: string | null;
          owner: string | null;
          priority: string;
          status: string;
          sla: string | null;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          requester?: string | null;
          category?: string | null;
          owner?: string | null;
          priority?: string;
          status?: string;
          sla?: string | null;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          requester?: string | null;
          category?: string | null;
          owner?: string | null;
          priority?: string;
          status?: string;
          sla?: string | null;
          description?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      request_notes: {
        Row: {
          id: string;
          request_id: string;
          body: string;
          created_at: string;
          created_by: string | null;
        };
        Insert: {
          id?: string;
          request_id: string;
          body: string;
          created_at?: string;
          created_by?: string | null;
        };
        Update: {
          id?: string;
          request_id?: string;
          body?: string;
          created_at?: string;
          created_by?: string | null;
        };
        Relationships: [];
      };
      request_events: {
        Row: {
          id: string;
          request_id: string;
          message: string;
          created_at: string;
          actor_email: string | null;
        };
        Insert: {
          id?: string;
          request_id: string;
          message: string;
          created_at?: string;
          actor_email?: string | null;
        };
        Update: {
          id?: string;
          request_id?: string;
          message?: string;
          created_at?: string;
          actor_email?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type RequestRow = Database["public"]["Tables"]["requests"]["Row"];
export type RequestNoteRow = Database["public"]["Tables"]["request_notes"]["Row"];
export type RequestEventRow = Database["public"]["Tables"]["request_events"]["Row"];
