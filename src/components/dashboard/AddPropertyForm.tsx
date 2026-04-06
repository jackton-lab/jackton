'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { createProperty, updateProperty } from '@/services/property/manageProperty';
import { generatePropertyDescription } from '@/services/ai/generateDescription';
import { useAuth } from '@/hooks/useAuth';
import { PropertyMap } from '@/components/ui/PropertyMap';
import { useAgents } from '@/services/ai/agentStore';
import { Loader2, Plus, Image as ImageIcon, Sparkles, MapPin, FileText, Zap, Save } from 'lucide-react';
import type { PropertyPost } from '@/types/property.types';

interface PropertyFormInputs {
  nama_proyek: string;
  tipe_properti: string;
  harga: number;
  lokasi: string;
  deskripsi: string;
  luas_tanah: number;
  luas_bangunan: number;
  kamar_tidur: number;
  kamar_mandi: number;
  foto_urls: string;
}

interface AddPropertyFormProps {
  onSuccess: () => void;
  initialData?: PropertyPost | null;
  onCancel?: () => void;
}

/**
 * Formulir Manajemen Listing Properti.
 * Upgrade: Auto-Reverse Geocoding Simulation & Dynamic Location Intelligence.
 */
export const AddPropertyForm = ({ onSuccess, initialData, onCancel }: AddPropertyFormProps) => {
  const { user } = useAuth();
  const { triggerMarketing, triggerCompliance } = useAgents();
  const [isLoading, setIsLoading] = useState(false);
  const [isDraftLoading, setIsDraftLoading] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  
  const [coords, setCoords] = useState({ 
    lat: initialData?.location_coords?.latitude || -6.2088, 
    lng: initialData?.location_coords?.longitude || 106.8456 
  });

  const { register, handleSubmit, reset, setValue, getValues, formState: { errors } } = useForm<PropertyFormInputs>({
    defaultValues: initialData ? {
      nama_proyek: initialData.nama_proyek,
      tipe_properti: initialData.tipe_properti,
      harga: initialData.harga,
      lokasi: initialData.lokasi,
      deskripsi: initialData.deskripsi,
      luas_tanah: initialData.spesifikasi.luas_tanah,
      luas_bangunan: initialData.spesifikasi.luas_bangunan,
      kamar_tidur: initialData.spesifikasi.kamar_tidur,
      kamar_mandi: initialData.spesifikasi.kamar_mandi,
      foto_urls: initialData.foto_url.join(', ')
    } : {}
  });

  // Dynamic Location Sync (Simulated Reverse Geocoding)
  const handleLocationSelect = (lat: number, lng: number) => {
    setCoords({ lat, lng });
    // Simulasi deteksi kota berbasis koordinat
    const mockCities = ['Jakarta Selatan', 'BSD City', 'Surabaya Barat', 'Bandung Utara', 'Medan Polonia'];
    const randomCity = mockCities[Math.floor(Math.random() * mockCities.length)];
    setValue('lokasi', `${randomCity}, Indonesia`);
  };

  useEffect(() => {
    if (initialData) {
      reset({
        nama_proyek: initialData.nama_proyek,
        tipe_properti: initialData.tipe_properti,
        harga: initialData.harga,
        lokasi: initialData.lokasi,
        deskripsi: initialData.deskripsi,
        luas_tanah: initialData.spesifikasi.luas_tanah,
        luas_bangunan: initialData.spesifikasi.luas_bangunan,
        kamar_tidur: initialData.spesifikasi.kamar_tidur,
        kamar_mandi: initialData.spesifikasi.kamar_mandi,
        foto_urls: initialData.foto_url.join(', ')
      });
      setCoords({
        lat: initialData.location_coords?.latitude || -6.2088,
        lng: initialData.location_coords?.longitude || 106.8456
      });
    }
  }, [initialData, reset]);

  const handleGenerateAI = async () => {
    const values = getValues();
    if (!values.nama_proyek || !values.lokasi) {
      alert('Mohon isi Nama Proyek dan Lokasi terlebih dahulu.');
      return;
    }
    setIsGeneratingAI(true);
    try {
      const description = await generatePropertyDescription({
        nama_proyek: values.nama_proyek,
        lokasi: values.lokasi,
        kamar_tidur: Number(values.kamar_tidur || 0),
        kamar_mandi: Number(values.kamar_mandi || 0),
        luas_tanah: Number(values.luas_tanah || 0),
        luas_bangunan: Number(values.luas_bangunan || 0),
      });
      setValue('deskripsi', description);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const processSubmission = async (data: PropertyFormInputs, status: 'available' | 'draft') => {
    if (!user) return;
    status === 'draft' ? setIsDraftLoading(true) : setIsLoading(true);
    setMessage(null);

    try {
      const propertyPayload: Partial<PropertyPost> = {
        nama_proyek: data.nama_proyek,
        tipe_properti: data.tipe_properti || 'Rumah',
        harga: Number(data.harga),
        lokasi: data.lokasi,
        deskripsi: data.deskripsi,
        foto_url: data.foto_urls.split(',').map(url => url.trim()).filter(url => url !== ''),
        status: status,
        location_coords: { latitude: coords.lat, longitude: coords.lng },
        spesifikasi: {
          luas_tanah: Number(data.luas_tanah),
          luas_bangunan: Number(data.luas_bangunan),
          kamar_tidur: Number(data.kamar_tidur),
          kamar_mandi: Number(data.kamar_mandi)
        }
      };

      if (initialData) {
        await updateProperty(initialData.id, propertyPayload, user.email?.split('@')[0] || 'Developer');
        setMessage({ type: 'success', text: 'Listing berhasil diperbarui!' });
      } else {
        await createProperty({
          ...propertyPayload as Omit<PropertyPost, 'id' | 'created_at' | 'version_history'>,
          info_developer: { id: user.id, nama: user.email?.split('@')[0] || 'Developer', kontak_wa: '628123456789' }
        });
        setMessage({ type: 'success', text: status === 'available' ? 'Listing dipublikasikan!' : 'Draf tersimpan.' });
        if (status === 'available') {
          triggerMarketing(data.nama_proyek, data.deskripsi);
          triggerCompliance(data.nama_proyek);
        }
      }
      
      if (!initialData) reset();
      onSuccess();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal memproses data.' });
    } finally {
      status === 'draft' ? setIsDraftLoading(false) : setIsLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 transition-all">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-zinc-900 p-2 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-lg">
            {initialData ? <Save className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
          </div>
          <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
            {initialData ? 'Edit Portofolio' : 'Unit Baru'}
          </h3>
        </div>
        {initialData && onCancel && (
          <button onClick={onCancel} className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all">Batal</button>
        )}
      </div>

      {message && (
        <div className={`mb-6 rounded-2xl p-4 text-sm font-semibold animate-in fade-in slide-in-from-top-1 duration-300 ${
          message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
        }`}>{message.text}</div>
      )}

      <form onSubmit={handleSubmit((data) => processSubmission(data, 'available'))} className="space-y-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Nama Proyek</label>
                <input {...register('nama_proyek', { required: true })} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" placeholder="Contoh: Senopati Suite" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Tipe</label>
                  <select {...register('tipe_properti', { required: true })} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900">
                    <option value="Rumah">Rumah</option><option value="Apartemen">Apartemen</option><option value="Ruko">Ruko</option><option value="Tanah">Tanah</option><option value="Kavling">Kavling</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Harga (IDR)</label>
                  <input type="number" {...register('harga', { required: true })} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" placeholder="8500000000" />
                </div>
              </div>
              <div className="group relative">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                   Lokasi Kota <span className="text-[8px] font-black text-blue-500 bg-blue-50 px-1.5 rounded animate-pulse">Auto-detect ready</span>
                </label>
                <input {...register('lokasi', { required: true })} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 font-bold" placeholder="Klik pada peta di bawah..." />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2"><MapPin className="h-3 w-3" /> Pin Peta (Klik untuk set Lokasi)</label>
              <PropertyMap latitude={coords.lat} longitude={coords.lng} height="200px" interactive={true} onLocationSelect={handleLocationSelect} />
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Luas Tanah (m²)</label><input type="number" {...register('luas_tanah')} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900" /></div>
              <div><label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Luas Bangunan (m²)</label><input type="number" {...register('luas_bangunan')} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Bedrooms</label><input type="number" {...register('kamar_tidur')} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900" /></div>
              <div><label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Bathrooms</label><input type="number" {...register('kamar_mandi')} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900" /></div>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2"><ImageIcon className="h-3 w-3" /> Visual URLs (Comma separated)</label>
              <textarea {...register('foto_urls', { required: true })} rows={4} className="mt-1 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900" placeholder="https://image1.com, https://image2.com" />
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-zinc-100 dark:border-zinc-900">
          <div className="relative">
            <div className="flex items-center justify-between mb-1">
              <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Market Description</label>
              <button type="button" onClick={handleGenerateAI} disabled={isGeneratingAI} className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-[10px] font-black text-blue-600 transition-all hover:bg-blue-100 active:scale-95 disabled:opacity-50 dark:bg-blue-900/20 dark:text-blue-400">
                {isGeneratingAI ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />} {isGeneratingAI ? 'AI Thinking...' : 'Optimize with AI'}
              </button>
            </div>
            <textarea {...register('deskripsi', { required: true })} rows={5} className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 leading-relaxed dark:text-zinc-100" placeholder="Gunakan asisten AI untuk hasil terbaik..." />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {!initialData && (
            <button type="button" onClick={handleSubmit((data) => processSubmission(data, 'draft'))} disabled={isLoading || isDraftLoading || isGeneratingAI} className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white py-4 text-sm font-bold text-zinc-600 transition-all hover:bg-zinc-50 active:scale-[0.98] disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              {isDraftLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <FileText className="h-5 w-5" />} Simpan Draf
            </button>
          )}
          <button type="submit" disabled={isLoading || isDraftLoading || isGeneratingAI} className="flex-[2] flex items-center justify-center gap-3 rounded-2xl bg-zinc-900 py-4 text-sm font-black text-white transition-all hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 shadow-2xl shadow-zinc-900/20">
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (initialData ? <Save className="h-5 w-5" /> : <Zap className="h-5 w-5" />)}
            {initialData ? 'Simpan Perubahan Unit' : 'Publikasikan Unit Sekarang'}
          </button>
        </div>
      </form>
    </div>
  );
};
