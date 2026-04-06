export interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number;
  label: string;
}

/**
 * Servis Data Spasial (The Market Watcher).
 * Menyediakan data intensitas pasar nasional untuk visualisasi Heatmap.
 */
export const getNationalHeatmap = async (): Promise<HeatmapPoint[]> => {
  // Mock data untuk kota-kota besar di Indonesia
  return [
    { lat: -6.2088, lng: 106.8456, intensity: 0.9, label: 'Jakarta Pusat' },
    { lat: -6.1751, lng: 106.8650, intensity: 0.8, label: 'Jakarta Timur' },
    { lat: -6.3006, lng: 106.6776, intensity: 0.95, label: 'BSD City' },
    { lat: -7.2575, lng: 112.7521, intensity: 0.75, label: 'Surabaya' },
    { lat: -6.9175, lng: 107.6191, intensity: 0.7, label: 'Bandung' },
    { lat: -8.4095, lng: 115.1889, intensity: 0.85, label: 'Bali' },
    { lat: 3.5952, lng: 98.6722, intensity: 0.6, label: 'Medan' },
    { lat: -5.1476, lng: 119.4327, intensity: 0.55, label: 'Makassar' },
    { lat: -0.0263, lng: 109.3425, intensity: 0.4, label: 'Pontianak' },
    { lat: -1.2692, lng: 116.8253, intensity: 0.5, label: 'Balikpapan' },
  ];
};
