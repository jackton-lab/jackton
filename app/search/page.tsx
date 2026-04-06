'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { Search, Building2, LayoutGrid, Newspaper, Map, BadgeCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { mockDevelopers } from '@/services/developer/getDeveloper';
import { mockProperties } from '@/services/feed/mockData';
import { mockArticles } from '@/services/search/mockMedia';
import { PropertyCard } from '@/components/feed/PropertyCard';
import { PropertyMap } from '@/components/ui/PropertyMap';

type SearchTab = 'brands' | 'properties' | 'media';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialType = searchParams.get('type') || 'Semua';
  const minPrice = Number(searchParams.get('min') || 0);
  const maxPrice = Number(searchParams.get('max') || 999999999999);

  const [activeTab, setActiveTab] = useState<SearchTab>(initialQuery || initialType !== 'Semua' ? 'properties' : 'brands');
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [showMap, setShowMap] = useState(false);

  // Filter Logic
  const filteredBrands = useMemo(() => mockDevelopers.filter(d => d.brandName.toLowerCase().includes(searchQuery.toLowerCase())), [searchQuery]);
  const filteredProperties = useMemo(() => mockProperties.filter(p => {
    const matchesSearch = p.nama_proyek.toLowerCase().includes(searchQuery.toLowerCase()) || p.lokasi.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = initialType === 'Semua' || p.tipe_properti === initialType;
    const matchesPrice = p.harga >= minPrice && p.harga <= maxPrice;
    return matchesSearch && matchesType && matchesPrice;
  }), [searchQuery, initialType, minPrice, maxPrice]);
  const filteredMedia = useMemo(() => mockArticles.filter(a => a.title.toLowerCase().includes(searchQuery.toLowerCase())), [searchQuery]);

  return (
    <>
      <div className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-xl dark:border-zinc-800 dark:bg-black/80">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600" />
            <input type="text" placeholder={`Cari ${activeTab === 'brands' ? 'developer' : 'unit properti'}...`} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-4 pl-12 pr-4 text-base font-medium focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50" />
          </div>
          <nav className="mt-6 flex items-center justify-center gap-8">
            {[{ id: 'brands', label: 'Brands', icon: Building2 }, { id: 'properties', label: 'Properties', icon: LayoutGrid }, { id: 'media', label: 'Media', icon: Newspaper }].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id as SearchTab)} className={`relative flex items-center gap-2 px-4 py-2 text-sm font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'text-zinc-900 dark:text-zinc-50' : 'text-zinc-400 hover:text-zinc-600'}`}>
                <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? 'text-blue-600' : ''}`} /> {tab.label}
                {activeTab === tab.id && <div className="absolute -bottom-[25px] left-0 h-1 w-full bg-blue-600 rounded-full animate-in fade-in" />}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12 pb-32 flex flex-col lg:flex-row gap-10">
        <div className="flex-1 min-w-0 space-y-10">
          {activeTab === 'brands' && (
            <div className="grid gap-6 sm:grid-cols-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {filteredBrands.map((dev) => (
                <Link key={dev.id} href={`/developer/${dev.id}`} className="group flex items-center gap-4 rounded-[2.5rem] border border-zinc-100 bg-white p-6 shadow-sm transition-all hover:shadow-xl dark:border-zinc-900 dark:bg-zinc-950">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-inner"><img src={dev.logoUrl} className="h-full w-full object-cover" /></div>
                  <div className="flex-1 min-w-0"><div className="flex items-center gap-1"><h3 className="truncate text-base font-black text-zinc-900 dark:text-zinc-50">{dev.brandName}</h3><BadgeCheck className="h-4 w-4 shrink-0 fill-blue-500 text-white" /></div><p className="mt-0.5 text-xs font-bold text-zinc-400 uppercase tracking-widest">{dev.listingsCount} Proyek Aktif</p></div>
                  <ArrowRight className="h-5 w-5 text-zinc-300 group-hover:translate-x-1 group-hover:text-blue-600" />
                </Link>
              ))}
            </div>
          )}

          {activeTab === 'properties' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
                <button onClick={() => setShowMap(!showMap)} className={`flex items-center gap-2 shrink-0 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-widest transition-all border ${showMap ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-zinc-200 text-zinc-600 dark:bg-zinc-900 dark:border-zinc-800'}`}><Map className="h-3.5 w-3.5" /> Spatial View</button>
                {['Rumah', 'Apartemen', 'Jakarta', 'Bali'].map(chip => (
                  <button key={chip} className="shrink-0 rounded-full border border-zinc-200 bg-white px-6 py-3.5 text-xs font-bold uppercase text-zinc-500 hover:border-zinc-900 dark:bg-zinc-950 dark:border-zinc-800">{chip}</button>
                ))}
              </div>
              <div className="grid gap-12">{filteredProperties.map(p => <PropertyCard key={p.id} property={p} />)}</div>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {filteredMedia.map(art => (
                <article key={art.id} className="group flex flex-col sm:flex-row gap-8 p-2 rounded-[2.5rem] transition-all hover:bg-white dark:hover:bg-zinc-900/50">
                  <div className="w-full sm:w-56 aspect-[16/10] shrink-0 overflow-hidden rounded-[2rem] shadow-xl border border-zinc-100 dark:border-zinc-900 relative"><img src={art.thumbnail} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-black/5" /></div>
                  <div className="space-y-4 flex-1 py-2 pr-4"><div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em]"><span className="text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md">{art.category}</span><span className="text-zinc-400">{art.readTime}</span></div><h3 className="text-2xl font-black text-zinc-900 leading-tight dark:text-zinc-50 group-hover:text-blue-600">{art.title}</h3><p className="text-base text-zinc-500 line-clamp-2 font-medium">{art.excerpt}</p></div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Spatial Side Panel */}
        {showMap && activeTab === 'properties' && (
          <aside className="hidden lg:block w-[400px] shrink-0 animate-in slide-in-from-right-4 duration-500">
            <div className="sticky top-40 space-y-6">
               <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400">Spatial Intelligence</h4>
                  <span className="text-[8px] font-black text-green-500 bg-green-50 px-2 py-1 rounded-full border border-green-100 uppercase tracking-widest">Map Synced</span>
               </div>
               <PropertyMap mode="heatmap" height="600px" />
               <div className="p-6 rounded-[2rem] bg-blue-600 text-white shadow-xl">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Insight</p>
                  <p className="mt-2 text-sm font-bold leading-relaxed">Menampilkan konsentrasi listing di area pencarian Anda. Geser peta untuk memfilter unit secara real-time.</p>
               </div>
            </div>
          </aside>
        )}
      </div>
    </>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black">
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-200 border-t-blue-600 shadow-xl" /></div>}><SearchContent /></Suspense>
    </main>
  );
}
