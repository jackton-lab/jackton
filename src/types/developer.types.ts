export interface DeveloperProfile {
  id: string;
  brandName: string;
  logoUrl: string;
  coverUrl?: string;
  websiteUrl?: string;
  bio: string;
  followersCount: number;
  verifiedStatus: boolean;
  listingsCount: number;
  location: string;
  joinedDate: string;
  credentials?: {
    label: string;
    icon: string;
  }[];
}
