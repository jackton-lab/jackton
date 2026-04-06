import { supabase } from '@/services/supabase/client';

/**
 * Mencatat data pencarian pengguna ke database.
 * Digunakan untuk memberikan insight kepada pengembang tentang tren pasar.
 */
export const logSearchQuery = async (query: string, type: string, minPrice: number, maxPrice: number) => {
  if (!query || query.length < 3) return;
  
  try {
    const { error } = await supabase
      .from('search_analytics')
      .insert([{
        query: query.trim().toLowerCase(),
        property_type: type,
        min_price: minPrice,
        max_price: maxPrice,
        created_at: new Date().toISOString()
      }]);
    
    if (error) console.warn('Search Analytics logging skipped: Table might not exist.');
  } catch (err) {
    // Non-blocking
  }
};

/**
 * Mengambil ringkasan pencarian populer dari database.
 */
export const getPopularSearches = async (limit: number = 5): Promise<string[]> => {
  try {
    // Simulasi pengambilan data populer (dalam database nyata gunakan grouping/counting)
    const { data, error } = await supabase
      .from('search_analytics')
      .select('query')
      .limit(limit * 5);

    if (error || !data) return ['BSD City', 'Senopati', 'Sudirman', 'Bali Villa', 'Surabaya Barat'];

    // Sederhana: Hitung frekuensi di sisi server/client sementara
    const counts: Record<string, number> = {};
    data.forEach(item => {
      const q = item.query;
      counts[q] = (counts[q] || 0) + 1;
    });

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(entry => entry[0])
      .slice(0, limit);
  } catch (err) {
    return ['BSD City', 'Senopati', 'Sudirman', 'Bali Villa', 'Surabaya Barat'];
  }
};
