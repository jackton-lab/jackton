import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDeveloperById } from '@/services/developer/getDeveloper';
import { mockProperties } from '@/services/feed/mockData';
import { DeveloperHeader } from '@/components/profile/DeveloperHeader';
import { PropertyCard } from '@/components/feed/PropertyCard';
import { Sparkles, Trophy, ShieldCheck, Leaf, Layout, Zap, ExternalLink, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface DeveloperPageProps {
  params: Promise<{
    id: string;
  }>;
}

const getIcon = (name: string) => {
  switch (name) {
    case 'Trophy': return Trophy;
    case 'ShieldCheck': return ShieldCheck;
    case 'Leaf': return Leaf;
    case 'Layout': return Layout;
    case 'Zap': return Zap;
    default: return Sparkles;
  }
};

/**
 * SEO Metadata Dinamis untuk Profil Pengembang.
 */
export async function generateMetadata({ params }: DeveloperPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const developer = await getDeveloperById(resolvedParams.id);
  
  if (!developer) {
    return { title: 'Pengembang Tidak Ditemukan' };
  }

  return {
    title: `${developer.brandName} - Profil Pengembang Resmi | Jackton`,
    description: `Lihat katalog proyek properti eksklusif dari ${developer.brandName}. Terverifikasi dan terpercaya.`,
  };
}

/**
 * Halaman Profil Pengembang Dinamis (National Scale).
 * Implementasi Alur 2: Membangun Trust & Showcasing Inventory.
 * Upgrade: Next.js 15 Async Params & Dynamic Credentials View.
 */
export default async function DeveloperProfilePage({ params }: DeveloperPageProps) {
  const resolvedParams = await params;
  const developer = await getDeveloperById(resolvedParams.id);

  if (!developer) {
    notFound();
  }

  const developerListings = mockProperties.filter(
    p => p.info_developer.id === developer.id
  );

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black">
      <DeveloperHeader developer={developer} />

      {/* Dynamic Trust Badges & Credentials - The LinkedIn Vibe */}
      <section className="bg-white dark:bg-zinc-950 border-b border-zinc-100 dark:border-zinc-900 py-6">
        <div className="mx-auto max-w-4xl px-6 flex flex-wrap items-center gap-6 sm:gap-10">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-green-500" />
            Verified by Jackton
          </div>
          
          {developer.credentials?.map((cred, idx) => {
            const IconComp = getIcon(cred.icon);
            return (
              <div key={idx} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
                <IconComp className="h-4 w-4 text-blue-500" />
                {cred.label}
              </div>
            );
          })}
        </div>
      </section>

      {/* Corporate Overview & Stats */}
      <section className="mx-auto max-w-4xl px-6 py-12 grid gap-8 sm:grid-cols-3">
         <div className="col-span-1 sm:col-span-2 space-y-4">
            <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-tighter">Corporate Overview</h3>
            <p className="text-sm font-medium text-zinc-500 leading-relaxed">
              Didirikan pada tahun {new Date(developer.joinedDate).getFullYear()}, {developer.brandName} telah menjadi salah satu pilar industri properti nasional. Jackton memvalidasi seluruh portofolio mereka melalui sistem audit otomatis untuk menjamin keamanan investasi Anda.
            </p>
         </div>
         <div className="col-span-1 rounded-3xl bg-zinc-900 p-8 text-white shadow-2xl dark:bg-zinc-100 dark:text-zinc-900 flex flex-col justify-center gap-4">
            <div className="flex items-center justify-between border-b border-white/10 dark:border-black/10 pb-4">
               <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Avg. Unit Price</span>
               <span className="text-lg font-black tracking-tighter">IDR 3.5B</span>
            </div>
            <div className="flex items-center justify-between">
               <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Market Trust</span>
               <div className="flex text-amber-400 dark:text-amber-500">
                 {[...Array(5)].map((_, i) => <Sparkles key={i} className="h-3 w-3 fill-current" />)}
               </div>
            </div>
         </div>
      </section>

      {/* Projects Grid Section */}
      <section className="mx-auto max-w-4xl px-6 py-16 sm:py-24 border-t border-zinc-200 dark:border-zinc-800">
        <div className="mb-12 flex flex-col gap-2">
          <div className="flex items-center justify-between">
             <h2 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">
               Katalog Portofolio Resmi
             </h2>
             <Link href="/search" className="flex items-center gap-1.5 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">
               Lihat di Peta <ArrowRight className="h-3 w-3" />
             </Link>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
            Menampilkan {developerListings.length} unit aktif di pasar nasional. Telah dioptimasi dengan AI.
          </p>
        </div>

        {developerListings.length > 0 ? (
          <div className="grid gap-12 sm:grid-cols-2">
            {developerListings.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="rounded-[3rem] border-2 border-dashed border-zinc-200 bg-white p-24 text-center dark:border-zinc-800 dark:bg-zinc-950 shadow-sm transition-all hover:border-zinc-300">
            <div className="inline-flex h-24 w-24 items-center justify-center rounded-[2rem] bg-zinc-50 dark:bg-zinc-900 mb-6 text-4xl shadow-inner border border-zinc-100 dark:border-zinc-800">🏗️</div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-widest">Belum ada listing aktif</h3>
            <p className="mt-4 text-sm text-zinc-500 max-w-xs mx-auto font-medium">Pengembang ini sedang mempersiapkan peluncuran proyek terbaru mereka ke jaringan Jackton.</p>
          </div>
        )}
      </section>

      {/* Professional Footer for Brand Trust */}
      <footer className="mt-20 border-t border-zinc-100 bg-white py-32 text-center dark:border-zinc-900 dark:bg-zinc-950">
        <div className="mx-auto max-w-2xl px-6">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 mb-6">Corporate Integrity</p>
          <h3 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-zinc-50 leading-none tracking-tighter">
            Bekerjasama Resmi dengan {developer.brandName}
          </h3>
          <p className="mt-8 text-zinc-500 leading-relaxed font-medium">
            Sebagai mitra strategis, Jackton menjamin bahwa seluruh data proyek, legalitas bangunan, dan ketersediaan unit telah divalidasi secara otonom oleh <span className="font-bold text-zinc-900 dark:text-zinc-100">Compliance AI</span> kami untuk memberikan rasa aman tanpa kompromi dalam investasi Anda.
          </p>
          <div className="mt-12 flex justify-center gap-4">
             {developer.websiteUrl && (
               <a 
                 href={developer.websiteUrl} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center gap-2 rounded-full bg-zinc-900 px-10 py-4 text-sm font-black text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 shadow-2xl"
               >
                 Situs Resmi Developer <ExternalLink className="h-4 w-4" />
               </a>
             )}
          </div>
        </div>
      </footer>
    </main>
  );
}
