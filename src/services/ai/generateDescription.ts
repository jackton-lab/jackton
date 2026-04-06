/**
 * Menghasilkan deskripsi pemasaran menggunakan API Proxy (Secure).
 */
export const generatePropertyDescription = async (data: {
  nama_proyek: string;
  lokasi: string;
  kamar_tidur: number;
  kamar_mandi: number;
  luas_tanah: number;
  luas_bangunan: number;
}): Promise<string> => {
  try {
    const response = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data })
    });

    const result = await response.json();

    if (!response.ok) {
      if (response.status === 503) {
        // Fallback deskripsi manual jika API Key belum dikonfigurasi
        return `${data.nama_proyek} berlokasi strategis di ${data.lokasi}. Hunian modern ini menawarkan kenyamanan dengan ${data.kamar_tidur} kamar tidur dan ${data.kamar_mandi} kamar mandi di atas lahan seluas ${data.luas_tanah}m2. Pilihan tepat untuk investasi atau tempat tinggal keluarga Anda.`;
      }
      throw new Error(result.error || 'Gagal generate AI');
    }

    if (!result.response) throw new Error('AI gagal menghasilkan teks.');

    return result.response;
  } catch (error) {
    console.error('AI Generation Error:', error);
    // Fallback ramah jika terjadi gangguan teknis
    return `${data.nama_proyek} adalah hunian eksklusif di ${data.lokasi}. Dilengkapi dengan spesifikasi mumpuni dan desain modern untuk mendukung gaya hidup Anda. Hubungi kami untuk rincian lebih lanjut.`;
  }
};
