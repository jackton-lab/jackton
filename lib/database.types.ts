/** Tipe baris tabel public — selaraskan dengan supabase/migrations */

export type ProfileKind = "developer" | "owner";
export type VerificationStatus = "pending" | "verified" | "rejected";
export type ListingStatus = "draft" | "in_review" | "live" | "paused" | "archived";

export interface ProfileRow {
  id: string;
  full_name: string | null;
  kind: ProfileKind;
  legal_name: string | null;
  verification_status: VerificationStatus;
  created_at: string;
  updated_at: string;
}

export interface ListingRow {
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
}

export interface LeadRow {
  id: string;
  listing_id: string;
  source: string;
  stage: string;
  contact_email: string | null;
  contact_phone: string | null;
  message: string | null;
  created_at: string;
}
