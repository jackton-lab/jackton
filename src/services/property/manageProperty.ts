import { supabase } from '@/services/supabase/client';
import type { PropertyPost } from '@/types/property.types';

/**
 * Membuat listing properti baru di database.
 */
export const createProperty = async (property: Omit<PropertyPost, 'id' | 'created_at' | 'version_history'>) => {
  const initialHistory = [{
    timestamp: new Date().toISOString(),
    action: 'Created Listing',
    changed_by: property.info_developer.nama
  }];

  const { data, error } = await supabase
    .from('properties')
    .insert([{ ...property, version_history: initialHistory }])
    .select()
    .single();

  if (error) throw error;
  return data as PropertyPost;
};

/**
 * Mengambil semua listing properti milik developer tertentu.
 */
export const getDeveloperProperties = async (developerId: string) => {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('info_developer->id', developerId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as PropertyPost[];
};

/**
 * Menghapus listing properti berdasarkan ID.
 */
export const deleteProperty = async (id: string) => {
  const { error } = await supabase
    .from('properties')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
};

/**
 * Memperbarui data listing properti dengan pencatatan versi (Versioning).
 */
export const updateProperty = async (id: string, updates: Partial<PropertyPost>, actorName: string) => {
  // 1. Ambil data lama untuk mendapatkan history sebelumnya
  const { data: current } = await supabase.from('properties').select('version_history').eq('id', id).single();
  
  const newHistoryEntry = {
    timestamp: new Date().toISOString(),
    action: `Updated: ${Object.keys(updates).join(', ')}`,
    changed_by: actorName
  };

  const updatedHistory = [...(current?.version_history || []), newHistoryEntry];

  const { data, error } = await supabase
    .from('properties')
    .update({ ...updates, version_history: updatedHistory })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as PropertyPost;
};
