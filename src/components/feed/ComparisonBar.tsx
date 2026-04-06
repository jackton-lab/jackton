'use client';

import React, { useState } from 'react';
import { useComparison } from '@/services/comparison/comparisonStore';
import { X, ArrowRightLeft, Trash2, Info, ChevronUp, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/utils/formatCurrency';

/**
 * Bilah terapung cerdas untuk perbandingan properti.
 * Upgrade: Ditambahkan "Quick Glance" stats dan drawer interaktif.
 */
export const ComparisonBar = () => {
  const { compareList, removeFromCompare, clearCompare } = useComparison();
  const [isExpanded, setIsExpanded] = useState(false);

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-[60] w-full max-w-2xl -translate-x-1/2 px-6 animate-in fade-in slide-in-from-bottom-8 duration-500 fill-mode-both">
      <div className={`flex flex-col rounded-[2.5rem] border border-zinc-200 bg-white/90 shadow-2xl backdrop-blur-3xl dark:border-zinc-800 dark:bg-zinc-950/90 transition-all duration-500 ${isExpanded ? 'p-8 gap-6' : 'p-4'}`}>
        
        {/* Expanded View: Quick Stats Glance */}
        {isExpanded && (
          <div className="grid grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {compareList.map((p) => (
              <div key={p.id} className="space-y-2 text-center">
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest truncate">{p.nama_proyek}</p>
                <p className="text-sm font-black text-zinc-900 dark:text-zinc-50">{formatCurrency(p.harga, true)}</p>
                <div className="flex justify-center gap-2 text-[8px] font-bold text-zinc-400 uppercase">
                   <span>{p.spesifikasi.kamar_tidur} BR</span>
                   <span>•</span>
                   <span>{p.spesifikasi.luas_bangunan}m²</span>
                </div>
              </div>
            ))}
            {[...Array(3 - compareList.length)].map((_, i) => (
              <div key={i} className="flex items-center justify-center border border-dashed border-zinc-100 dark:border-zinc-900 rounded-2xl p-4">
                 <p className="text-[8px] font-black text-zinc-300 uppercase tracking-widest">Kosong</p>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar px-2">
            {compareList.map((property) => (
              <div key={property.id} className="relative shrink-0 group">
                <div className="h-14 w-14 overflow-hidden rounded-2xl border-2 border-white dark:border-zinc-800 shadow-md transition-transform group-hover:scale-105">
                  <img src={property.foto_url[0]} alt="" className="h-full w-full object-cover" />
                </div>
                <button 
                  onClick={() => removeFromCompare(property.id)}
                  className="absolute -right-1.5 -top-1.5 rounded-full bg-zinc-900 p-1 text-white shadow-xl dark:bg-zinc-100 dark:text-zinc-900 transition-all hover:bg-red-500 hover:text-white"
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              </div>
            ))}
            {compareList.length < 3 && (
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
                <span className="text-[10px] font-black text-zinc-400">+{3 - compareList.length}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 pl-4 border-l border-zinc-100 dark:border-zinc-800">
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-3 rounded-2xl bg-zinc-100 text-zinc-500 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 transition-all active:scale-90"
              title="Quick Stats"
            >
              {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
            <button 
              onClick={clearCompare}
              className="p-3 rounded-2xl text-zinc-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <Link 
              href="/compare"
              className="flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3.5 text-xs font-black uppercase tracking-widest text-white shadow-2xl shadow-blue-600/30 transition-all hover:bg-blue-700 active:scale-95"
            >
              <ArrowRightLeft className="h-4 w-4" />
              Go
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
