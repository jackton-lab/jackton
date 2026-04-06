export interface PropertyPost {
  id: string;
  nama_proyek: string;
  tipe_properti: string;
  harga: number;
  lokasi: string;
  foto_url: string[];
  masterplan_url?: string;
  deskripsi: string;
  info_developer: {
    id: string;
    nama: string;
    logo_url?: string;
    kontak_wa: string;
  };
  spesifikasi: {
    luas_tanah: number;
    luas_bangunan: number;
    kamar_tidur: number;
    kamar_mandi: number;
  };
  agent_notes?: {
    verified_by: string;
    tour_date: string;
    vibe: string;
    hidden_details: string[];
  };
  status: 'available' | 'sold_out' | 'coming_soon' | 'draft';
  location_coords?: {
    latitude: number;
    longitude: number;
  };
  version_history?: {
    timestamp: string;
    action: string;
    changed_by: string;
  }[];
  fractional_investment?: {
    total_shares: number;
    available_shares: number;
    price_per_share: number;
    estimated_annual_yield: number;
  };
  created_at: string;
}
