export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type ProfileKind = "developer" | "owner" | "buyer";
export type VerificationStatus = "pending" | "verified" | "rejected";
export type ListingStatus = "draft" | "in_review" | "live" | "paused" | "archived";
export type LeadStage =
  | "new"
  | "qualified"
  | "visit_scheduled"
  | "negotiation"
  | "won"
  | "lost";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          kind: ProfileKind;
          legal_name: string | null;
          verification_status: VerificationStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          kind?: ProfileKind;
          legal_name?: string | null;
          verification_status?: VerificationStatus;
        };
        Update: {
          kind?: ProfileKind;
          legal_name?: string | null;
          verification_status?: VerificationStatus;
        };
        Relationships: [];
      };
      listings: {
        Row: {
          id: string;
          publisher_id: string;
          title: string;
          normalized_address: string;
          lat: number | null;
          lng: number | null;
          external_registry_id: string | null;
          status: ListingStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          publisher_id: string;
          title: string;
          normalized_address: string;
          lat?: number | null;
          lng?: number | null;
          external_registry_id?: string | null;
          status?: ListingStatus;
        };
        Update: {
          title?: string;
          normalized_address?: string;
          lat?: number | null;
          lng?: number | null;
          external_registry_id?: string | null;
          status?: ListingStatus;
        };
        Relationships: [
          {
            foreignKeyName: "listings_publisher_id_fkey";
            columns: ["publisher_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      leads: {
        Row: {
          id: string;
          listing_id: string;
          contact_email: string | null;
          source: string;
          stage: LeadStage;
          created_at: string;
        };
        Insert: {
          id?: string;
          listing_id: string;
          contact_email?: string | null;
          source?: string;
          stage?: LeadStage;
        };
        Update: {
          contact_email?: string | null;
          source?: string;
          stage?: LeadStage;
        };
        Relationships: [
          {
            foreignKeyName: "leads_listing_id_fkey";
            columns: ["listing_id"];
            isOneToOne: false;
            referencedRelation: "listings";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
