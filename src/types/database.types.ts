export interface UserProfile {
  id: string;
  role: 'admin' | 'developer' | 'user';
  brand_name?: string;
  logo_url?: string;
  created_at: string;
}

export type FollowUpStatus = 'new' | 'contacted' | 'negotiation' | 'closed' | 'lost';

/**
 * Interface untuk data prospek (leads) pengembang properti.
 */
export interface DeveloperLead {
  id: string;
  nama_klien: string;
  nomor_wa: string;
  ketertarikan_proyek: string;
  status_follow_up: FollowUpStatus;
  lead_score?: number; // 1-10
  source?: 'Marketplace' | 'AI Concierge' | 'Manual';
  ai_summary?: string;
  chat_log?: { role: string; content: string; timestamp: string }[];
  created_at: string;
}
