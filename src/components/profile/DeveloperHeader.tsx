'use client';

import React, { useState } from 'react';
import { BadgeCheck, MapPin, Phone, Share2, Plus, Building2, Globe } from 'lucide-react';
import type { DeveloperProfile } from '@/types/developer.types';

interface DeveloperHeaderProps {
  developer: DeveloperProfile;
}

/**
 * Profil Eksekutif Developer (The LinkedIn Executive View).
 * Desain mewah dengan Cover Photo, Logo presisi, dan Statistik Kredibel.
 */
export const DeveloperHeader = ({ developer }: DeveloperHeaderProps) => {
  const [isFollowing, setIsFollowing] = useState(false);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('id-ID', { notation: 'compact' }).format(num);
  };

  return (
    <div className="relative w-full bg-zinc-50 dark:bg-black">
      {/* Header Cover - LinkedIn Style */}
      <div className="relative h-48 w-full overflow-hidden sm:h-64 lg:h-80">
        <img 
          src={developer.coverUrl || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'} 
          className="h-full w-full object-cover"
          alt="Company Cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="mx-auto max-w-4xl px-6">
        <div className="relative -mt-12 sm:-mt-16 lg:-mt-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            {/* Logo Perusahaan */}
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl sm:h-32 sm:w-32 lg:h-40 lg:w-40 dark:border-zinc-950 dark:bg-zinc-900">
              <img 
                src={developer.logoUrl} 
                alt={developer.brandName}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Tombol Aksi */}
            <div className="flex flex-wrap gap-3 pb-2 sm:pb-4">
              <button
                onClick={() => setIsFollowing(!isFollowing)}
                className={`flex items-center gap-2 rounded-full px-8 py-2.5 text-sm font-bold transition-all active:scale-95 shadow-xl ${
                  isFollowing
                    ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800'
                    : 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                }`}
              >
                {!isFollowing && <Plus className="h-4 w-4" />}
                {isFollowing ? 'Mengikuti' : 'Ikuti Brand'}
              </button>
              <button className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white/80 backdrop-blur-xl transition-all hover:bg-zinc-50 active:scale-90 dark:border-zinc-800 dark:bg-black/50 dark:hover:bg-zinc-900">
                <Share2 className="h-4 w-4 text-zinc-600 dark:text-zinc-400" />
              </button>
            </div>
          </div>

          {/* Info Perusahaan */}
          <div className="mt-8 space-y-6 pb-12">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50 leading-none">
                  {developer.brandName}
                </h1>
                {developer.verifiedStatus && (
                  <BadgeCheck className="h-8 w-8 fill-blue-500 text-white shadow-sm" />
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-zinc-400 uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{developer.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Corporate Member</span>
                </div>
                {developer.websiteUrl && (
                  <a 
                    href={developer.websiteUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>Official Website</span>
                  </a>
                )}
              </div>
            </div>

            {/* Deskripsi/Bio Perusahaan */}
            <p className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {developer.bio}
            </p>

            {/* Statistics Row */}
            <div className="flex gap-10 border-t border-zinc-100 pt-8 dark:border-zinc-900">
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-black text-zinc-900 dark:text-zinc-50">{formatNumber(developer.followersCount)}</span>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Followers</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-black text-zinc-900 dark:text-zinc-50">{developer.listingsCount}</span>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Katalog Proyek</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-black text-zinc-900 dark:text-zinc-50">Top 10</span>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Market Rank</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
