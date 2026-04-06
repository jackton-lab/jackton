import { mockProperties } from './mockData';
import type { PropertyPost } from '@/types/property.types';

/**
 * Mengambil data properti spesifik berdasarkan ID.
 * Menggunakan mockData sebagai sumber data sementara.
 */
export const getPropertyById = async (id: string): Promise<PropertyPost | null> => {
  // Simulasi fetch delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  const property = mockProperties.find((p) => p.id === id);
  return property || null;
};
