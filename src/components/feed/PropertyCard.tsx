'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  MapPin, 
  Bed, 
  Bath, 
  MessageCircle, 
  Heart, 
  Layers, 
  BadgeCheck, 
  Share2,
  ExternalLink,
  Flame,
  PieChart
} from 'lucide-react';
import { formatCurrency } from '@/utils/formatCurrency';
import { useComparison } from '@/services/comparison/comparisonStore';
import type { PropertyPost } from '@/types/property.types';

interface PropertyCardProps {
  property: PropertyPost;
}

/**
 * The Professional Immersive Feed Card.
 * Upgrade: Ditambahkan indikator Fractional Investment dan layout harga baru.
 */
export const PropertyCard = ({ property }: PropertyCardProps) => {
  const [isSaved, setIsSaved] = useState(false);
  const { addToCompare, removeFromCompare, isComparing } = useComparison();
  const comparing = isComparing(property.id);

  const saveCount = useMemo(() => {
    return (property.id.length * 42) % 150 + 12;
  }, [property.id]);

  const isTrending = saveCount > 100;

  useEffect(() => {
    const saved = localStorage.getItem(`saved_${property.id}`);
    if (saved) setIsSaved(true);
  }, [property.id]);

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = !isSaved;
    setIsSaved(newState);
    if (newState) {
      localStorage.setItem(`saved_${property.id}`, 'true');
    } else {
      localStorage.removeItem(`saved_${property.id}`);
    }
  };

  const toggleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (comparing) {
      removeFromCompare(property.id);
    } else {
      addToCompare(property);
    }
  };

  return (
    <article className="mx-auto w-full max-w-2xl bg-white dark:bg-zinc-950 border-y sm:border border-zinc-100 dark:border-zinc-900 sm:rounded-[2.5rem] overflow-hidden shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-zinc-200/20 dark:hover:shadow-black/40 mb-12 group">
      {/* Header Post */}
      <div className="flex items-center justify-between px-8 py-6">
        <Link 
          href={`/developer/${property.info_developer.id}`}
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-4"
        >
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm transition-transform group-hover:scale-105">
            <Image 
              src={property.info_developer.logo_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(property.info_developer.nama)}&background=random`} 
              alt={property.info_developer.nama}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 transition-colors">
                {property.info_developer.nama}
              </span>
              <BadgeCheck className="h-4 w-4 fill-blue-500 text-white" />
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none">
              <MapPin className="h-2.5 w-2.5" />
              {property.lokasi}
            </div>
          </div>
        </Link>
        <div className="flex items-center gap-2">
           {isTrending && (
             <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-[8px] font-black uppercase tracking-widest text-orange-600 animate-pulse">
                <Flame className="h-2.5 w-2.5 fill-orange-600" /> Trending
             </span>
           )}
           <button className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
             <Share2 className="h-5 w-5" />
           </button>
        </div>
      </div>

      {/* Immersive Visual */}
      <Link href={`/feed/${property.id}`}>
        <div className="relative aspect-[4/5] sm:aspect-square w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <Image
            src={property.foto_url[0]}
            alt={property.nama_proyek}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
            priority={property.id === 'prop-1'}
          />
          <div className="absolute top-8 left-8 flex flex-col gap-2 items-start">
            <span className={`inline-flex rounded-full px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-2xl backdrop-blur-xl border border-white/20 ${
              property.status === 'available' ? 'bg-green-500/60' : 
              property.status === 'coming_soon' ? 'bg-blue-500/60' : 'bg-zinc-500/60'
            }`}>
              {property.status.replace('_', ' ')}
            </span>
            {property.fractional_investment && (
              <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white bg-indigo-600/80 shadow-2xl backdrop-blur-xl border border-white/20">
                <PieChart className="h-3 w-3" /> Fractional Token
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Action Bar & Details */}
      <div className="p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center gap-1">
               <button onClick={toggleSave} className="group flex items-center justify-center transition-all active:scale-75">
                 <Heart className={`h-8 w-8 transition-colors ${isSaved ? 'fill-red-500 text-red-500 shadow-xl' : 'text-zinc-900 dark:text-zinc-50 hover:text-zinc-500'}`} />
               </button>
               <span className="text-[8px] font-black text-zinc-400 uppercase tracking-tighter">{saveCount + (isSaved ? 1 : 0)} Saves</span>
            </div>
            <button onClick={toggleCompare} className={`transition-all active:scale-75 ${comparing ? 'text-blue-600' : 'text-zinc-900 dark:text-zinc-50 hover:text-zinc-500'}`}>
              <Layers className="h-8 w-8" />
            </button>
            <Link href={`/feed/${property.id}`} className="text-zinc-900 dark:text-zinc-50 hover:text-zinc-500 transition-all active:scale-75">
              <MessageCircle className="h-8 w-8" />
            </Link>
          </div>
          <Link href={`/feed/${property.id}`} className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-blue-600 transition-all shadow-inner">
            Eksplorasi Unit <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-3xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">
              {property.nama_proyek}
            </h2>
            <div className="flex flex-col gap-1">
              <p className="text-4xl font-black text-blue-600 dark:text-blue-400 tracking-tighter">
                {formatCurrency(property.harga)}
              </p>
              {property.fractional_investment && (
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                     Mulai dari {formatCurrency(property.fractional_investment.price_per_share)} / Lot
                   </span>
                   <span className="text-[10px] font-bold text-zinc-400 uppercase">({property.fractional_investment.estimated_annual_yield}% Est. Yield)</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-8 pt-4 border-t border-zinc-100 dark:border-zinc-900">
            <div className="flex items-center gap-2.5">
              <Bed className="h-5 w-5 text-zinc-400" />
              <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400">{property.spesifikasi.kamar_tidur} Bed</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Bath className="h-5 w-5 text-zinc-400" />
              <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400">{property.spesifikasi.kamar_mandi} Bath</span>
            </div>
            <div className="ml-auto">
               <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline underline-offset-4 decoration-2">
                 Lihat Masterplan
               </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-50 dark:border-zinc-900/50">
          <Link href={`/developer/${property.info_developer.id}`} onClick={(e) => e.stopPropagation()} className="group/dev flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-zinc-100 flex items-center justify-center text-sm font-black text-zinc-500 border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 shadow-sm transition-transform group-hover/dev:scale-110 relative overflow-hidden">
              {property.info_developer.logo_url ? <Image src={property.info_developer.logo_url} alt="" fill className="object-cover" /> : property.info_developer.nama.charAt(0)}
            </div>
            <span className="text-xs font-black text-zinc-500 uppercase tracking-widest group-hover/dev:text-blue-600 transition-colors">{property.info_developer.nama}</span>
          </Link>
          <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
            {new Date(property.created_at).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}
          </div>
        </div>
      </div>
    </article>
  );
};
