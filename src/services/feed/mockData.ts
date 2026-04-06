import type { PropertyPost } from '@/types/property.types';

export const mockProperties: PropertyPost[] = [
  {
    id: 'prop-1',
    nama_proyek: 'Senopati Executive Suite',
    tipe_properti: 'Apartemen',
    harga: 8500000000,
    lokasi: 'Jakarta Selatan, DKI Jakarta',
    foto_url: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070&auto=format&fit=crop'],
    deskripsi: 'Apartemen mewah di jantung Jakarta Selatan dengan akses langsung ke SCBD.',
    info_developer: {
      id: 'dev-1',
      nama: 'Agung Sedayu Group',
      kontak_wa: '628123456789'
    },
    spesifikasi: {
      luas_tanah: 0,
      luas_bangunan: 120,
      kamar_tidur: 3,
      kamar_mandi: 3
    },
    agent_notes: {
      verified_by: 'Budi Santoso',
      tour_date: '2024-03-12',
      vibe: 'Modern, Quiet, High-Class',
      hidden_details: [
        'Insulasi suara sangat baik, tidak terdengar bising lalu lintas Sudirman.',
        'View dari balkon menghadap langsung ke skyline tanpa halangan gedung lain.',
        'Sistem tata udara sentral sangat efisien.'
      ]
    },
    status: 'available',
    location_coords: { latitude: -6.2247, longitude: 106.8077 },
    created_at: new Date().toISOString()
  },
  {
    id: 'prop-2',
    nama_proyek: 'BSD Green Village',
    tipe_properti: 'Rumah',
    harga: 2400000000,
    lokasi: 'Tangerang, Banten',
    foto_url: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop'],
    deskripsi: 'Hunian modern dengan konsep smart city dan lingkungan hijau di BSD.',
    info_developer: {
      id: 'dev-3',
      nama: 'Sinar Mas Land',
      kontak_wa: '628111111111'
    },
    spesifikasi: {
      luas_tanah: 150,
      luas_bangunan: 110,
      kamar_tidur: 3,
      kamar_mandi: 2
    },
    agent_notes: {
      verified_by: 'Siti Rahmawati',
      tour_date: '2024-03-14',
      vibe: 'Family Friendly, Green, Active',
      hidden_details: [
        'Clubhouse hanya berjarak 2 menit berjalan kaki.',
        'Sirkulasi udara di ruang tamu sangat optimal karena langit-langit tinggi (high ceiling).',
        'Area taman belakang cukup luas untuk ditambah kolam renang kecil.'
      ]
    },
    status: 'available',
    location_coords: { latitude: -6.3007, longitude: 106.6711 },
    created_at: new Date().toISOString()
  },
  {
    id: 'prop-3',
    nama_proyek: 'Ciputra World Surabaya',
    tipe_properti: 'Apartemen',
    harga: 3200000000,
    lokasi: 'Surabaya Barat, Jawa Timur',
    foto_url: ['https://images.unsplash.com/photo-1513584684374-8bdb7489feef?q=80&w=2070&auto=format&fit=crop'],
    deskripsi: 'Condominium eksklusif terintegrasi dengan mall terbesar di Surabaya.',
    info_developer: {
      id: 'dev-2',
      nama: 'Ciputra Group',
      kontak_wa: '628222222222'
    },
    spesifikasi: {
      luas_tanah: 0,
      luas_bangunan: 85,
      kamar_tidur: 2,
      kamar_mandi: 1
    },
    status: 'available',
    fractional_investment: {
      total_shares: 500,
      available_shares: 120,
      price_per_share: 6400000,
      estimated_annual_yield: 9.2
    },
    location_coords: { latitude: -7.2914, longitude: 112.7121 },
    created_at: new Date().toISOString()
  },
  {
    id: 'prop-4',
    nama_proyek: 'Dago Highland Villa',
    tipe_properti: 'Rumah',
    harga: 4750000000,
    lokasi: 'Bandung, Jawa Barat',
    foto_url: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2065&auto=format&fit=crop'],
    deskripsi: 'Villa dengan pemandangan kota Bandung yang menakjubkan di kawasan Dago.',
    info_developer: {
      id: 'dev-4',
      nama: 'Istana Group',
      kontak_wa: '628333333333'
    },
    spesifikasi: {
      luas_tanah: 500,
      luas_bangunan: 250,
      kamar_tidur: 4,
      kamar_mandi: 3
    },
    status: 'coming_soon',
    location_coords: { latitude: -6.8667, longitude: 107.6167 },
    created_at: new Date().toISOString()
  },
  {
    id: 'prop-5',
    nama_proyek: 'Medan Center Point',
    tipe_properti: 'Apartemen',
    harga: 1800000000,
    lokasi: 'Medan, Sumatera Utara',
    foto_url: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080&auto=format&fit=crop'],
    deskripsi: 'Hunian strategis di pusat bisnis kota Medan dengan fasilitas lengkap.',
    info_developer: {
      id: 'dev-5',
      nama: 'Agung Podomoro Land',
      kontak_wa: '628444444444'
    },
    spesifikasi: {
      luas_tanah: 100,
      luas_bangunan: 90,
      kamar_tidur: 2,
      kamar_mandi: 2
    },
    status: 'available',
    location_coords: { latitude: 3.5912, longitude: 98.6751 },
    created_at: new Date().toISOString()
  },
  {
    id: 'prop-6',
    nama_proyek: 'Semarang Hills View',
    tipe_properti: 'Rumah',
    harga: 1250000000,
    lokasi: 'Semarang, Jawa Tengah',
    foto_url: ['https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?q=80&w=2070&auto=format&fit=crop'],
    deskripsi: 'Rumah di perbukitan dengan udara sejuk dan lingkungan aman di Semarang Atas.',
    info_developer: {
      id: 'dev-6',
      nama: 'Bukit Semarang Baru',
      kontak_wa: '628555555555'
    },
    spesifikasi: {
      luas_tanah: 200,
      luas_bangunan: 120,
      kamar_tidur: 3,
      kamar_mandi: 2
    },
    status: 'available',
    location_coords: { latitude: -7.0425, longitude: 110.4381 },
    created_at: new Date().toISOString()
  }
];

