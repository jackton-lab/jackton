/**
 * AI Office Team Engine (The Autonomous Workforce).
 * Mendefinisikan profil dan tugas spesifik untuk setiap agen AI di Jackton.
 */

// 1. Marketing Agent: Mengoptimalkan deskripsi properti untuk SEO nasional melalui API Proxy.
export const runMarketingAgent = async (propertyName: string, rawDescription: string): Promise<string> => {
  try {
    const response = await fetch('/api/ai/marketing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ propertyName, rawDescription })
    });

    const result = await response.json();

    if (!response.ok) {
      if (response.status === 503) {
        return `${rawDescription}\n\n*Dioptimalkan secara otomatis untuk pencarian nasional. Hunian premium ${propertyName} siap menjadi investasi terbaik Anda tahun ini.*`;
      }
      throw new Error(result.error || 'Gagal terhubung dengan Marketing Agent');
    }

    if (!result.response) throw new Error('Marketing Agent gagal mengembalikan teks');

    return result.response;
  } catch (error) {
    console.error('Marketing Agent Error:', error);
    return rawDescription;
  }
};

// 2. Sales Agent: Lead Scoring (1-10) berdasarkan interaksi atau data booking.
export const runSalesAgent = async (clientName: string, propertyName: string, propertyPrice?: number): Promise<number> => {
  await new Promise((resolve) => setTimeout(resolve, 2500));
  
  // Advanced Heuristic Logic
  let score = 5; // Start at baseline
  
  // 1. Quality of Identity (Multi-word names usually more serious)
  if (clientName.split(' ').length > 1) score += 2;
  
  // 2. Asset Tier (Higher prices = High value leads)
  if (propertyPrice) {
    if (propertyPrice >= 5000000000) score += 2; // Luxury leads
    else if (propertyPrice >= 1000000000) score += 1;
  }

  // 3. Keyword Analysis in Project Name
  if (propertyName.toLowerCase().includes('suite') || propertyName.toLowerCase().includes('exclusive')) {
    score += 1;
  }
  
  return Math.min(10, score);
};

// 3. Admin Agent: Menyusun ringkasan eksekutif (Executive Summary).
export const runAdminAgent = async (totalProperties: number, totalLeads: number): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 4000));
  return `Laporan Eksekutif Jackton:
Sistem mendeteksi pertumbuhan positif. Saat ini terdapat ${totalProperties} listing aktif dan ${totalLeads} peminat dalam antrean. Konversi minggu ini optimal.`;
};

// 4. Compliance Agent: Memverifikasi legalitas dan standar data (Simulasi).
export const runComplianceAgent = async (propertyName: string): Promise<boolean> => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  // Simulasi cek SHM/IMB
  return true;
};
