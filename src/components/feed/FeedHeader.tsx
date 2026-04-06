import React from 'react';
import { Search, X, MapPin } from 'lucide-react';

interface FeedHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCity: string;
  onCityChange: (city: string) => void;
}

export const FeedHeader = ({ 
  searchQuery, 
  onSearchChange, 
  activeCity, 
  onCityChange 
}: FeedHeaderProps) => {
  const topCities = ['Semua', 'Jakarta', 'Tangerang', 'Surabaya', 'Bandung', 'Semarang', 'Medan', 'Bali', 'Makassar'];

  const clearFilters = () => {
    onSearchChange('');
    onCityChange('Semua');
  };

  const hasFilters = searchQuery !== '' || activeCity !== 'Semua';

  return (
    <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-zinc-200 dark:bg-black/80 dark:border-zinc-800">
      <div className="mx-auto max-w-6xl px-6 py-6 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 leading-none">
              Marketplace Properti Nasional
            </h1>
            {hasFilters && (
              <button 
                onClick={clearFilters}
                className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-red-600 transition-colors"
              >
                <X className="h-3 w-3" /> Reset
              </button>
            )}
          </div>
          
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Cari perumahan, apartemen, atau kota..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-2xl border border-zinc-200 bg-zinc-50/50 py-3.5 pl-11 pr-4 text-sm font-medium focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100"
            />
          </div>
        </div>

        {/* Scrollable Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900">
            <MapPin className="h-4 w-4 text-zinc-400" />
          </div>
          {topCities.map((city) => (
            <button
              key={city}
              onClick={() => onCityChange(city)}
              className={`whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-bold transition-all duration-300 ${
                activeCity === city
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-lg shadow-zinc-900/20'
                  : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
