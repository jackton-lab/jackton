'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { PropertyCard } from '@/components/feed/PropertyCard';
import { mockProperties } from '@/services/feed/mockData';
import { Heart, Home, FolderHeart, Plus, MoreHorizontal, Trash2 } from 'lucide-react';
import Link from 'next/link';
import type { PropertyPost } from '@/types/property.types';

/**
 * Halaman Properti Tersimpan (Wishlist Collections).
 * Menampilkan koleksi properti dengan sistem folder kategori untuk High-Intent Buyers.
 */
export default function SavedPropertiesPage() {
  const [savedLeads, setSavedLeads] = useState<PropertyPost[]>([]);
  const [folders, setFolders] = useState<string[]>(['Semua', 'Investasi', 'Hunian Utama']);
  const [activeFolder, setActiveTab] = useState('Semua');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Membaca data saved dari localStorage
    const saved = mockProperties.filter(p => localStorage.getItem(`saved_${p.id}`) === 'true');
    setSavedLeads(saved);
    
    const savedFolders = localStorage.getItem('wishlist_folders');
    if (savedFolders) setFolders(JSON.parse(savedFolders));
    
    setIsLoading(false);
  }, []);

  const filteredSaved = useMemo(() => {
    if (activeFolder === 'Semua') return savedLeads;
    // Simulasi filter folder (dalam data nyata gunakan properti category/folder_id)
    return savedLeads.filter(p => p.tipe_properti === (activeFolder === 'Investasi' ? 'Apartemen' : 'Rumah'));
  }, [savedLeads, activeFolder]);

  const addFolder = () => {
    const name = prompt('Nama Koleksi Baru:');
    if (name && !folders.includes(name)) {
      const updated = [...folders, name];
      setFolders(updated);
      localStorage.setItem('wishlist_folders', JSON.stringify(updated));
    }
  };

  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black"><div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-200 border-t-blue-600" /></div>;
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black">
      {/* Header Area */}
      <div className="w-full bg-zinc-900 pt-20 pb-24 dark:bg-zinc-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-transparent" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 mb-6 border border-blue-500/20">
            <FolderHeart className="h-3 w-3 fill-blue-500" />
            Wishlist Collections
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
            Koleksi Tersimpan
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base max-w-lg mx-auto">
            Organisir hunian impian Anda ke dalam kategori spesifik untuk memudahkan pengambilan keputusan.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 -mt-8 relative z-20">
         {/* Folder Navigation */}
         <div className="flex items-center gap-2 overflow-x-auto no-scrollbar bg-white dark:bg-zinc-900 p-2 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-xl">
            {folders.map(folder => (
              <button 
                key={folder}
                onClick={() => setActiveTab(folder)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  activeFolder === folder 
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900' 
                    : 'text-zinc-400 hover:text-zinc-900'
                }`}
              >
                {folder}
              </button>
            ))}
            <button 
              onClick={addFolder}
              className="ml-2 p-2.5 rounded-full bg-zinc-50 text-zinc-400 hover:bg-zinc-100 hover:text-blue-600 transition-all dark:bg-zinc-800"
            >
              <Plus className="h-4 w-4" />
            </button>
         </div>
      </div>

      {/* Content Area */}
      <div className="mx-auto max-w-4xl px-4 py-16 md:py-24">
        {filteredSaved.length > 0 ? (
          <div className="space-y-12">
            <div className="flex items-center justify-between px-2">
               <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-widest">{activeFolder}</h2>
               <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{filteredSaved.length} Unit Tersimpan</span>
            </div>
            <section className="flex flex-col gap-10">
              {filteredSaved.map((property) => (
                <div key={property.id} className="animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
                  <PropertyCard property={property} />
                </div>
              ))}
            </section>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center bg-white dark:bg-zinc-950 rounded-[3rem] border border-zinc-100 dark:border-zinc-900 shadow-sm">
            <div className="rounded-full bg-zinc-50 p-8 dark:bg-zinc-900 mb-6">
              <Home className="h-12 w-12 text-zinc-300" />
            </div>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50">Koleksi masih kosong</h3>
            <p className="mt-2 text-zinc-500 max-w-xs mx-auto mb-10">Unit yang Anda sukai akan muncul di sini untuk dikelompokkan.</p>
            <Link 
              href="/feed"
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-10 py-4 text-sm font-black text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900"
            >
              Kembali Belanja
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
