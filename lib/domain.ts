/**
 * Model domain Jackton — sumber kebenaran untuk aturan bisnis di kode.
 * Tanpa broker; penerbit hanya developer atau owner terverifikasi.
 */

export type PublisherKind = "developer" | "owner";

export type VerificationStatus = "pending" | "verified" | "rejected";

export interface Publisher {
  id: string;
  kind: PublisherKind;
  legalName: string;
  verification: VerificationStatus;
}

/** Kunci deduplikasi — mencegah double listing lintas akun. */
export interface ListingIdentityKey {
  /** Normalisasi alamat + koordinat (atau ID resmi properti jika ada). */
  normalizedAddress: string;
  lat?: number;
  lng?: number;
  externalRegistryId?: string;
}

export type ListingStatus = "draft" | "in_review" | "live" | "paused" | "archived";

export interface Listing {
  id: string;
  publisherId: string;
  title: string;
  identityKey: ListingIdentityKey;
  status: ListingStatus;
  createdAt: string;
  updatedAt: string;
}

export type LeadStage =
  | "new"
  | "qualified"
  | "visit_scheduled"
  | "negotiation"
  | "won"
  | "lost";

export interface Lead {
  id: string;
  listingId: string;
  source: "jackton_app" | "direct" | "campaign";
  stage: LeadStage;
  createdAt: string;
}
