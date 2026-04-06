'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { PropertyCard } from '@/components/feed/PropertyCard';
import { SmartSearch } from '@/components/SmartSearch';
import { ComparisonBar } from '@/components/feed/ComparisonBar';
import { mockProperties } from '@/services/feed/mockData';
import { Sparkles, TrendingUp, Filter } from 'lucide-react';
import type { PropertyPost } from '@/types/property.types';

/**
 * The Professional Immersive Feed (ALUR 1).
 * Upgrade: Algorithmic "For You" Feed & Market Segmentation.
 */
export default function PropertyFeedPage() {
  const [feedMode, setFeedMode] = useState<'foryou' | 'trending' | 'newest'>('foryou');
  const [displayedProperties, setDisplayedProperties] = useState<PropertyPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Algorithmic Sorting Simulation
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      let sorted = [...mockProperties];
      if (feedMode === 'foryou') {
        // Mock personalization: prioritize properties with higher prices and certain locations
        sorted.sort((a, b) => b.harga - a.harga);
      } else if (feedMode === 'trending') {
        // Mock trending: randomize heavily for simulation
        sorted = sorted.sort(() => 0.5 - Math.random());
      } else if (feedMode === 'newest') {
        // Chronological
        sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      }
      setDisplayedProperties(sorted);
      setIsLoading(false);
    }, 600);
    
    return () => clearTimeout(timer);
  }, [feedMode]);

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black">
      {/* Header Aesthetic Area */}
      <div className="w-full bg-zinc-900 pt-20 pb-32 dark:bg-zinc-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 via-zinc-900/10 to-zinc-900 dark:from-blue-900/10 dark:via-black/10 dark:to-black" />
        
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white mb-6 border border-white/20 backdrop-blur-md">
            <Sparkles className="h-3 w-3" /> AI-Curated Experience
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tighter mb-4 leading-tight">
            Eksplorasi Properti <br/><span className="text-blue-400">Tanpa Distraksi.</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base max-w-lg mx-auto font-medium">
            Sistem kami mempelajari interaksi Anda untuk menyajikan kurasi unit paling relevan dengan gaya hidup dan portofolio investasi Anda.
          </p>
        </div>
      </div>

      {/* Smart Search Controller */}
      <div className="mx-auto max-w-6xl px-6 -mt-12 relative z-40">
        <SmartSearch />
        
        {/* Feed Algorithmic Tabs */}
        <div className="mt-10 flex items-center justify-center gap-2 overflow-x-auto no-scrollbar">
           {[
             { id: 'foryou', label: 'For You', icon: Sparkles },
             { id: 'trending', label: 'Trending Now', icon: TrendingUp },
             { id: 'newest', label: 'Just Listed', icon: Filter },
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setFeedMode(tab.id as any)}
               className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                 feedMode === tab.id 
                   ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xl scale-105'
                   : 'bg-white text-zinc-500 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
               }`}
             >
               <tab.icon className={`h-4 w-4 ${feedMode === tab.id ? (tab.id === 'foryou' ? 'text-blue-400' : tab.id === 'trending' ? 'text-red-400' : '') : ''}`} />
               {tab.label}
             </button>
           ))}
        </div>
      </div>

      {/* Timeline Feed Container */}
      <div className="mx-auto max-w-4xl px-4 py-16 md:py-24 min-h-[50vh]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-4 py-20">
             <div className="h-10 w-10 border-4 border-zinc-200 border-t-blue-600 rounded-full animate-spin shadow-xl" />
             <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 animate-pulse">Personalizing Feed...</p>
          </div>
        ) : (
          <section className="flex flex-col gap-12">
            {displayedProperties.map((property, idx) => (
              <div 
                key={property.id} 
                className="animate-in fade-in slide-in-from-bottom-12 fill-mode-both"
                style={{ animationDelay: `${idx * 150}ms`, animationDuration: '700ms' }}
              >
                <PropertyCard property={property} />
              </div>
            ))}
          </section>
        )}
      </div>

      {/* Floating Comparison Controller */}
      <ComparisonBar />
    </main>
  );
}
