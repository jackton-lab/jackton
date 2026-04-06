'use client';

import React, { useState, useEffect } from 'react';
import { useComparison } from '@/services/comparison/comparisonStore';
import { formatCurrency } from '@/utils/formatCurrency';
import { 
  ChevronLeft, MapPin, Bed, Bath, Maximize, Home, X, Trash2, ArrowRight,
  Trophy, BadgeCheck, Building2, Sparkles, Loader2, Zap
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

/**
 * Halaman Perbandingan Properti (The Decider).
 * Upgrade: AI-Powered Verdict & Recommendation Engine.
 */
export default function ComparisonPage() {
  const router = useRouter();
  const { compareList, removeFromCompare, clearCompare, bestValueId } = useComparison();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiVerdict, setAiVerdict] = useState<string | null>(null);

  useEffect(() => {
    if (compareList.length > 1) {
      setIsAnalyzing(true);
      setAiVerdict(null);
      // Simulate AI Analysis
      const timer = setTimeout(() => {
        const best = compareList.find(p => p.id === bestValueId) || compareList[0];
        setAiVerdict(`Berdasarkan analisis algoritma Jackton, ${best.nama_proyek} dari ${best.info_developer.nama} menawarkan Value for Money terbaik dengan harga ${formatCurrency(Math.round(best.harga / best.spesifikasi.luas_bangunan))}/m². Cocok untuk investasi jangka panjang maupun hunian utama.`);
        setIsAnalyzing(false);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setAiVerdict(null);
    }
  }, [compareList, bestValueId]);

  if (compareList.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-black p-6">
        <div className="text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-xl dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
            <Home className="h-10 w-10 text-zinc-300" />
          </div>
          <h1 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-widest">Daftar Banding Kosong</h1>
          <p className="text-zinc-500 max-w-xs mx-auto text-sm font-medium">Jelajahi marketplace dan tambahkan unit untuk dibandingkan di sini.</p>
          <button onClick={() => router.push('/feed')} className="rounded-full bg-zinc-900 px-10 py-4 text-sm font-black text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900">
            Mulai Eksplorasi
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black pb-32">
      {/* Header */}
      <div className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 py-6 backdrop-blur-xl dark:border-zinc-800 dark:bg-black/80">
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => router.back()} className="rounded-full bg-zinc-100 p-2.5 transition-all hover:bg-zinc-200 dark:bg-zinc-900"><ChevronLeft className="h-5 w-5" /></button>
            <h1 className="text-xl font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-widest">The Decider</h1>
          </div>
          <button onClick={clearCompare} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-red-500 hover:text-red-600 transition-colors">
            <Trash2 className="h-3.5 w-3.5" /> Bersihkan Semua
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12 space-y-12">
        {/* AI Verdict Section */}
        {compareList.length > 1 && (
          <div className="rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-blue-800 p-1 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-700">
             <div className="rounded-[2.4rem] bg-white dark:bg-zinc-950 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-8 relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 opacity-5"><Zap className="h-64 w-64 text-blue-600" /></div>
                <div className="h-16 w-16 shrink-0 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 shadow-inner">
                   {isAnalyzing ? <Loader2 className="h-8 w-8 animate-spin" /> : <Sparkles className="h-8 w-8" />}
                </div>
                <div className="relative z-10 flex-1">
                   <div className="flex items-center gap-2 mb-2">
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600">Jackton AI Verdict</span>
                     <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-ping" />
                   </div>
                   <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight leading-snug">
                     {isAnalyzing ? 'Menganalisis matriks harga dan spesifikasi...' : aiVerdict}
                   </h2>
                </div>
             </div>
          </div>
        )}

        {/* Comparison Table */}
        <div className="overflow-x-auto no-scrollbar bg-white dark:bg-zinc-950 rounded-[3rem] border border-zinc-200 dark:border-zinc-800 shadow-sm p-6">
          <table className="w-full min-w-[800px] border-separate border-spacing-x-4">
            <thead>
              <tr>
                <th className="w-1/4"></th>
                {compareList.map((property) => (
                  <th key={property.id} className="w-1/4 align-top pb-10">
                    <div className={`relative group p-4 rounded-[2.5rem] transition-all duration-500 border ${bestValueId === property.id ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20 shadow-xl' : 'border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900'}`}>
                      {bestValueId === property.id && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-1.5 text-[8px] font-black uppercase tracking-[0.2em] text-white shadow-xl animate-bounce">
                           <Trophy className="h-3 w-3" /> Best Value
                        </div>
                      )}
                      <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-zinc-200 shadow-sm dark:border-zinc-800 relative">
                        <img src={property.foto_url[0]} className="h-full w-full object-cover transition-transform group-hover:scale-105 duration-700" />
                        <div className="absolute top-3 left-3">
                           <span className="inline-flex rounded-full bg-black/60 px-3 py-1 text-[8px] font-black uppercase tracking-widest text-white backdrop-blur-md">
                             {property.status.replace('_', ' ')}
                           </span>
                        </div>
                      </div>
                      <button onClick={() => removeFromCompare(property.id)} className="absolute -right-2 -top-2 z-10 rounded-full bg-white p-2 text-zinc-400 shadow-lg dark:bg-zinc-800 transition-all hover:scale-110 active:scale-90 hover:text-red-500">
                        <X className="h-4 w-4" />
                      </button>
                      <div className="mt-6 flex items-center gap-3">
                         <div className="h-8 w-8 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white overflow-hidden shrink-0 shadow-sm">
                            {property.info_developer.logo_url ? <img src={property.info_developer.logo_url} className="h-full w-full object-cover" /> : <Building2 className="h-full w-full p-2 text-zinc-300" />}
                         </div>
                         <h3 className="text-left text-[10px] font-black leading-tight line-clamp-1 text-zinc-500 uppercase tracking-widest">{property.info_developer.nama}</h3>
                      </div>
                      <h3 className="mt-3 text-left text-lg font-black leading-tight line-clamp-2 dark:text-zinc-100 tracking-tighter">{property.nama_proyek}</h3>
                    </div>
                  </th>
                ))}
                {[...Array(3 - compareList.length)].map((_, i) => (
                  <th key={`empty-${i}`} className="w-1/4 align-top pb-10">
                    <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-[2.5rem] border-2 border-dashed border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/30 hover:border-blue-500 transition-colors cursor-pointer" onClick={() => router.push('/feed')}>
                      <div className="h-12 w-12 rounded-full bg-white dark:bg-zinc-800 flex items-center justify-center shadow-sm mb-3">
                         <PlusIcon className="h-5 w-5 text-zinc-400" />
                      </div>
                      <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Tambahkan Unit</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm">
              <ComparisonRow label="Harga Unit" values={compareList.map(p => formatCurrency(p.harga))} highlight={true} />
              <ComparisonRow label="Harga / m²" values={compareList.map(p => formatCurrency(Math.round(p.harga / p.spesifikasi.luas_bangunan)))} isBest={bestValueId} ids={compareList.map(p => p.id)} />
              <ComparisonRow label="Lokasi" icon={<MapPin className="h-3.5 w-3.5" />} values={compareList.map(p => p.lokasi)} />
              <ComparisonRow label="Luas Bangunan" icon={<Maximize className="h-3.5 w-3.5" />} values={compareList.map(p => `${p.spesifikasi.luas_bangunan} m²`)} />
              <ComparisonRow label="Luas Tanah" icon={<Home className="h-3.5 w-3.5" />} values={compareList.map(p => `${p.spesifikasi.luas_tanah} m²`)} />
              <ComparisonRow label="Kamar Tidur" icon={<Bed className="h-3.5 w-3.5" />} values={compareList.map(p => p.spesifikasi.kamar_tidur)} />
              <ComparisonRow label="Kamar Mandi" icon={<Bath className="h-3.5 w-3.5" />} values={compareList.map(p => p.spesifikasi.kamar_mandi)} />
              
              {/* Action Buttons Row */}
              <tr>
                <td className="pt-10"></td>
                {compareList.map((property) => (
                  <td key={property.id} className="pt-10 text-center">
                    <Link 
                      href={`/feed/${property.id}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 py-4 text-xs font-black text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 shadow-xl"
                    >
                      Lihat Detail <ArrowRight className="h-4 w-4" />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

const ComparisonRow = ({ label, values, icon, highlight, isBest, ids }: any) => (
  <tr className="border-b border-zinc-100 dark:border-zinc-900/50 group">
    <td className="py-6 pr-6">
      <div className="flex items-center gap-3">
        {icon && <div className="h-8 w-8 rounded-xl bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-zinc-400 group-hover:text-blue-600 transition-colors">{icon}</div>}
        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{label}</span>
      </div>
    </td>
    {values.map((val: any, i: number) => (
      <td key={i} className={`py-6 text-center transition-all ${highlight ? 'text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter' : 'text-sm font-bold text-zinc-600 dark:text-zinc-300'}`}>
        <div className={`inline-flex px-4 py-1.5 rounded-xl ${isBest && ids[i] === isBest ? 'bg-blue-600 text-white shadow-lg' : ''}`}>
           {val}
        </div>
      </td>
    ))}
    {[...Array(3 - values.length)].map((_, i) => (
      <td key={`empty-${i}`} className="py-6"></td>
    ))}
  </tr>
);

const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);
