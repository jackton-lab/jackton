'use client';
import { useState, FormEvent, useEffect, useMemo } from 'react';
import { Search, MapPin, Home, DollarSign, ChevronDown, Clock, X, ArrowRight, TrendingUp, Sparkles, Loader2, Zap } from 'lucide-react'; 
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { logSearchQuery, getPopularSearches } from '@/services/analytics/searchAnalytics';
import { mockProperties } from '@/services/feed/mockData';
import { formatCurrency } from '@/utils/formatCurrency';

/**
 * Smart Search Component - The Premium Discovery Tool.
 * Upgrade: Zillow-Style AI Natural Language Search.
 */
export const SmartSearch = () => {
  const router = useRouter();
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('Semua');
  const [priceRange, setPriceRange] = useState('Semua Harga');
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const [isPriceOpen, setIsPriceOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [trendingSearches, setTrendingSearches] = useState<string[]>([]);
  const [showPreviews, setShowPreviews] = useState(false);
  const [isAISearching, setIsAISearching] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('recent_searches');
    if (saved) setRecentSearches(JSON.parse(saved));
    getPopularSearches(5).then(setTrendingSearches);
  }, []);

  const previews = useMemo(() => {
    if (!location || location.length < 2) return [];
    return mockProperties
      .filter(p => p.nama_proyek.toLowerCase().includes(location.toLowerCase()) || p.lokasi.toLowerCase().includes(location.toLowerCase()))
      .slice(0, 3);
  }, [location]);

  const hotPicks = useMemo(() => mockProperties.slice(0, 2), []);

  const propertyTypes = ['Semua', 'Rumah', 'Apartemen', 'Ruko', 'Tanah', 'Kavling'];
  const priceRanges = [
    { label: 'Semua Harga', min: 0, max: Infinity },
    { label: '< 1 Miliar', min: 0, max: 1000000000 },
    { label: '1 - 5 Miliar', min: 1000000000, max: 5000000000 },
    { label: '5 - 10 Miliar', min: 5000000000, max: 10000000000 },
    { label: '> 10 Miliar', min: 10000000000, max: Infinity },
  ];

  const saveSearch = (query: string) => {
    if (!query) return;
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recent_searches', JSON.stringify(updated));
  };

  const executeAISearch = async () => {
    if (!location) return;
    setIsAISearching(true);
    setShowPreviews(false);

    try {
      const res = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: location })
      });

      if (!res.ok) throw new Error('AI Search failed');
      const filters = await res.json();
      
      const params = new URLSearchParams();
      if (filters.location) params.set('q', filters.location);
      if (filters.propertyType && filters.propertyType !== 'Semua') params.set('type', filters.propertyType);
      if (filters.minPrice !== undefined) params.set('min', filters.minPrice.toString());
      if (filters.maxPrice !== undefined && filters.maxPrice < 999999999999) params.set('max', filters.maxPrice.toString());
      
      saveSearch(location);
      logSearchQuery(filters.location || location, filters.propertyType || 'Semua', filters.minPrice || 0, filters.maxPrice || 0);
      
      router.push(`/search?${params.toString()}`);
    } catch (err) {
      // Fallback to standard search if AI fails
      handleStandardSearch();
    } finally {
      setIsAISearching(false);
    }
  };

  const handleStandardSearch = (customQuery?: string) => {
    const finalQuery = customQuery || location;
    const params = new URLSearchParams();
    if (finalQuery) {
      params.set('q', finalQuery);
      saveSearch(finalQuery);
    }
    if (propertyType !== 'Semua') params.set('type', propertyType);
    
    let min = 0;
    let max = 999999999999;

    if (priceRange !== 'Semua Harga') {
      const selectedRange = priceRanges.find(r => r.label === priceRange);
      if (selectedRange) {
        min = selectedRange.min;
        max = selectedRange.max === Infinity ? 999999999999 : selectedRange.max;
        params.set('min', min.toString());
        params.set('max', max.toString());
      }
    }
    setShowPreviews(false);
    logSearchQuery(finalQuery, propertyType, min, max);
    router.push(`/search?${params.toString()}`);
  };

  const handleSubmit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    // If user has typed a longer sentence, assume they want AI search
    if (location.split(' ').length > 2) {
      executeAISearch();
    } else {
      handleStandardSearch();
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4">
      <div className="relative">
        <form onSubmit={handleSubmit} className={`bg-white p-2 rounded-full flex items-center gap-4 border transition-all duration-500 relative z-40 dark:bg-zinc-950 ${isAISearching ? 'shadow-[0_0_40px_rgba(59,130,246,0.3)] border-blue-500' : 'shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-zinc-100 dark:border-zinc-800 hover:shadow-2xl'}`}>
          <div className="flex-1 flex items-center pl-6 gap-3 border-r border-zinc-100 dark:border-zinc-800">
            {isAISearching ? <Loader2 className="text-blue-500 w-5 h-5 shrink-0 animate-spin" /> : <MapPin className="text-zinc-400 w-5 h-5 shrink-0" />}
            <input 
              type="text" 
              placeholder="Coba ketik: 'Rumah di BSD harga di bawah 3 Miliar'" 
              className={`w-full bg-transparent outline-none py-4 font-bold transition-all ${isAISearching ? 'text-blue-600 dark:text-blue-400 placeholder-blue-300' : 'text-zinc-900 dark:text-zinc-50 placeholder-zinc-400'}`}
              value={location} 
              onChange={(e) => { setLocation(e.target.value); setShowPreviews(true); }} 
              onFocus={() => setShowPreviews(true)} 
              disabled={isAISearching}
            />
          </div>
          <div className="relative hidden md:block border-r border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-3 px-6 py-3 cursor-pointer hover:bg-zinc-50 rounded-2xl transition-colors dark:hover:bg-zinc-900" onClick={() => { setIsTypeOpen(!isTypeOpen); setIsPriceOpen(false); setShowPreviews(false); }}>
              <Home className="text-zinc-400 w-5 h-5 shrink-0" />
              <div className="flex flex-col"><span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none mb-1">Tipe</span><span className="text-sm font-black text-zinc-900 dark:text-zinc-100 whitespace-nowrap leading-none">{propertyType}</span></div>
              <ChevronDown className={`text-zinc-400 w-4 h-4 transition-transform duration-300 ${isTypeOpen ? 'rotate-180' : ''}`} />
            </div>
            {isTypeOpen && (
              <div className="absolute top-[calc(100%+1rem)] left-0 w-56 bg-white border border-zinc-100 rounded-3xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200 dark:bg-zinc-950 dark:border-zinc-800">
                <div className="p-2 space-y-1">{propertyTypes.map((type) => (<div key={type} className={`px-4 py-3 rounded-2xl cursor-pointer font-bold transition-all ${propertyType === type ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20' : 'text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-900'}`} onClick={() => { setPropertyType(type); setIsTypeOpen(false); }}>{type}</div>))}</div>
              </div>
            )}
          </div>
          <div className="relative hidden lg:block border-r border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-3 px-6 py-3 cursor-pointer hover:bg-zinc-50 rounded-2xl transition-colors dark:hover:bg-zinc-900" onClick={() => { setIsPriceOpen(!isPriceOpen); setIsTypeOpen(false); setShowPreviews(false); }}>
              <DollarSign className="text-zinc-400 w-5 h-5 shrink-0" />
              <div className="flex flex-col"><span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none mb-1">Anggaran</span><span className="text-sm font-black text-zinc-900 dark:text-zinc-100 whitespace-nowrap leading-none">{priceRange}</span></div>
              <ChevronDown className={`text-zinc-400 w-4 h-4 transition-transform duration-300 ${isPriceOpen ? 'rotate-180' : ''}`} />
            </div>
            {isPriceOpen && (
              <div className="absolute top-[calc(100%+1rem)] left-0 w-64 bg-white border border-zinc-100 rounded-3xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200 dark:bg-zinc-950 dark:border-zinc-800">
                <div className="p-2 space-y-1">{priceRanges.map((range) => (<div key={range.label} className={`px-4 py-3 rounded-2xl cursor-pointer font-bold transition-all ${priceRange === range.label ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20' : 'text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-900'}`} onClick={() => { setPriceRange(range.label); setIsPriceOpen(false); }}>{range.label}</div>))}</div>
              </div>
            )}
          </div>
          
          <button type="submit" disabled={isAISearching} className="bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 px-10 py-4 rounded-full font-black transition-all active:scale-95 flex items-center gap-2 shadow-xl shadow-zinc-900/20 disabled:opacity-50">
            {isAISearching ? <Zap className="w-5 h-5 text-blue-500 animate-pulse" /> : <Search className="w-5 h-5" />}
            <span className="hidden xl:inline">{isAISearching ? 'AI Processing...' : 'Cari Properti'}</span>
          </button>
        </form>

        {showPreviews && (
          <div className="absolute top-[calc(100%-2rem)] left-0 right-0 pt-12 pb-8 bg-white border border-zinc-100 rounded-b-[3.5rem] shadow-2xl z-30 animate-in fade-in slide-in-from-top-4 duration-300 dark:bg-zinc-950 dark:border-zinc-800">
             <div className="px-10 grid gap-10 md:grid-cols-2">
                <div className="space-y-6 border-r border-zinc-50 dark:border-zinc-900 pr-10">
                   <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] flex items-center gap-2">
                      <TrendingUp className="h-3 w-3 text-blue-600" /> {location ? 'Instant Matches' : 'Trending Locations'}
                   </p>
                   <div className="space-y-2">
                      {location ? previews.map(p => (
                        <Link key={p.id} href={`/feed/${p.id}`} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all">
                           <div className="h-12 w-12 rounded-xl overflow-hidden shrink-0"><img src={p.foto_url[0]} className="h-full w-full object-cover" /></div>
                           <div className="flex-1 min-w-0"><h5 className="text-sm font-black text-zinc-900 dark:text-zinc-100 truncate">{p.nama_proyek}</h5><p className="text-[10px] font-bold text-zinc-400 uppercase truncate">{p.lokasi}</p></div>
                           <ArrowRight className="h-3 w-3 text-zinc-300" />
                        </Link>
                      )) : trendingSearches.map((s, i) => (
                        <button key={i} onClick={() => handleStandardSearch(s)} className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-600 hover:bg-blue-50 hover:text-blue-600 dark:text-zinc-400 dark:hover:bg-blue-900/20 transition-all"># {s}</button>
                      ))}
                   </div>
                </div>
                <div className="space-y-6">
                   <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] flex items-center gap-2">
                      <Sparkles className="h-3 w-3 text-amber-500" /> Hot Picks Today
                   </p>
                   <div className="space-y-4">
                      {hotPicks.map(p => (
                        <Link key={p.id} href={`/feed/${p.id}`} className="block relative group rounded-2xl overflow-hidden aspect-[16/7] border border-zinc-100 dark:border-zinc-800 shadow-sm">
                           <img src={p.foto_url[0]} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex flex-col justify-end">
                              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">{p.info_developer.nama}</p>
                              <h6 className="text-white font-black text-sm tracking-tight">{p.nama_proyek}</h6>
                           </div>
                        </Link>
                      ))}
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>

      {!showPreviews && recentSearches.length > 0 && (
        <div className="flex items-center gap-3 px-6 animate-in fade-in slide-in-from-top-2 duration-500">
          <div className="flex items-center gap-1.5 text-[10px] font-black text-zinc-400 uppercase tracking-widest mr-2"><Clock className="h-3 w-3" /> Recent:</div>
          {recentSearches.map((s, i) => (
            <button key={i} onClick={() => handleStandardSearch(s)} className="px-4 py-1.5 rounded-full border border-zinc-200 bg-white/50 text-[10px] font-bold text-zinc-500 hover:border-zinc-900 hover:text-zinc-900 transition-all dark:border-zinc-800 dark:bg-zinc-900/50">{s}</button>
          ))}
          <button onClick={() => { setRecentSearches([]); localStorage.removeItem('recent_searches'); }} className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"><X className="h-3 w-3 text-zinc-300 hover:text-red-500" /></button>
        </div>
      )}
    </div>
  );
}

export default SmartSearch;
