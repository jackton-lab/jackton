'use client';

import React, { useState, useEffect } from 'react';
import { 
  MapPin, Bed, Bath, Maximize, Home, ChevronLeft, Share2, MessageCircle, 
  Building2, Calendar, BadgeCheck, Layout, Layers, ShieldCheck, ArrowRight, Eye, PlayCircle, CheckCircle2
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ImageGallery } from './ImageGallery';
import { PropertyMap } from '@/components/ui/PropertyMap';
import { MortgageSimulator } from './MortgageSimulator';
import { BookingModal } from './BookingModal';
import { ChatBubble } from '@/components/ui/ChatBubble';
import { StoryPlayer } from '@/components/ui/StoryPlayer';
import { RenovationCalculator } from './RenovationCalculator';
import { FractionalInvestModule } from './FractionalInvestModule';
import { formatCurrency } from '@/utils/formatCurrency';
import type { PropertyPost } from '@/types/property.types';

interface PropertyDetailViewProps {
  property: PropertyPost;
}

/**
 * The Conversion Funnel View (Alur 2).
 * Upgrade: Social Commerce integration, Agent Notes (Redfin style), and Renovation Calculator (Rightmove style).
 */
export const PropertyDetailView = ({ property }: PropertyDetailViewProps) => {
  const router = useRouter();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [viewers] = useState(Math.floor(Math.random() * 5) + 2);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowToast(true), 3000);
    const hideTimer = setTimeout(() => setShowToast(false), 8000);
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
  }, []);

  const waLink = `https://wa.me/${property.info_developer.kontak_wa}?text=${encodeURIComponent(
    `Halo, saya tertarik dengan "${property.nama_proyek}" di ${property.lokasi}. Bisa kirim brosur PDF?`
  )}`;

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-black pb-32 sm:pb-40">
      
      {/* 1. Immersive Story Player */}
      <StoryPlayer 
        isOpen={isStoryOpen} 
        onClose={() => setIsStoryOpen(false)} 
        mediaUrls={property.foto_url} 
        propertyName={property.nama_proyek} 
      />

      {/* 2. Social Pressure Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 z-[60] -translate-x-1/2 animate-in slide-in-from-top-4 duration-500">
           <div className="flex items-center gap-3 rounded-2xl bg-white/80 p-4 shadow-2xl backdrop-blur-xl border border-zinc-100 dark:bg-zinc-900/80 dark:border-zinc-800">
              <div className="h-2 w-2 rounded-full bg-blue-500 animate-ping" />
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-900 dark:text-zinc-100">
                Seseorang baru saja melakukan booking di cluster ini
              </p>
           </div>
        </div>
      )}

      {/* 3. Header Controls */}
      <nav className="fixed top-0 z-50 w-full px-6 py-4 flex items-center justify-between pointer-events-none">
        <button 
          onClick={() => router.back()}
          className="p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-xl pointer-events-auto transition-all hover:bg-white/40 active:scale-90"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <div className="flex items-center gap-2 pointer-events-auto">
           <button onClick={() => setIsStoryOpen(true)} className="flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white shadow-xl transition-all hover:bg-white/40">
              <PlayCircle className="h-4 w-4" /> Watch Story
           </button>
           <button className="p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white shadow-xl transition-all hover:bg-white/40 active:scale-90">
             <Share2 className="h-5 w-5" />
           </button>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-0 sm:px-6 pt-0 sm:pt-24">
        <ImageGallery 
          imageUrls={property.foto_url} 
          propertyName={property.nama_proyek}
          propertyPrice={formatCurrency(property.harga)}
        />
      </section>

      <main className="mx-auto max-w-4xl px-6 mt-12 space-y-12">
        {/* Core Info Card */}
        <div className="rounded-[2.5rem] bg-white p-8 sm:p-12 shadow-2xl shadow-black/5 border border-zinc-100 dark:bg-zinc-950 dark:border-zinc-900">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full bg-blue-600 px-4 py-1 text-[10px] font-black text-white uppercase tracking-[0.2em]">
                  {property.status.replace('_', ' ')}
                </span>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-50 dark:bg-zinc-900 text-zinc-400 font-bold text-[10px] uppercase tracking-widest border border-zinc-100 dark:border-zinc-800">
                  <Eye className="h-3 w-3" />
                  {viewers} orang sedang melihat
                </div>
              </div>
              <h1 className="text-4xl font-black text-zinc-900 dark:text-zinc-50 leading-tight tracking-tighter sm:text-5xl">
                {property.nama_proyek}
              </h1>
              <h2 className="text-5xl font-black text-blue-600 dark:text-blue-400 tabular-nums tracking-tighter">
                {formatCurrency(property.harga)}
              </h2>
            </div>
            
            <Link 
              href={`/developer/${property.info_developer.id}`}
              className="group flex items-center gap-4 p-4 rounded-3xl bg-zinc-50 border border-zinc-100 transition-all hover:bg-white hover:shadow-xl dark:bg-zinc-900 dark:border-zinc-800"
            >
              <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center border border-zinc-200 dark:bg-zinc-800 shadow-sm overflow-hidden relative">
                {property.info_developer.logo_url ? (
                  <Image src={property.info_developer.logo_url} alt={property.info_developer.nama} fill className="object-cover" />
                ) : (
                  <Building2 className="h-6 w-6 text-zinc-400" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Official Developer</p>
                  <BadgeCheck className="h-3 w-3 fill-blue-500 text-white" />
                </div>
                <p className="text-base font-black text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 transition-colors">
                  {property.info_developer.nama}
                </p>
              </div>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Kamar Tidur', value: property.spesifikasi.kamar_tidur, icon: Bed },
              { label: 'Kamar Mandi', value: property.spesifikasi.kamar_mandi, icon: Bath },
              { label: 'Luas Bangunan', value: `${property.spesifikasi.luas_bangunan} m²`, icon: Maximize },
              { label: 'Luas Tanah', value: `${property.spesifikasi.luas_tanah} m²`, icon: Home },
            ].map((spec, i) => (
              <div key={i} className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-zinc-50 border border-zinc-100 dark:bg-zinc-900 dark:border-zinc-800 shadow-inner">
                <spec.icon className="h-6 w-6 text-zinc-400" />
                <div className="text-center">
                  <p className="text-lg font-black text-zinc-900 dark:text-zinc-50">{spec.value}</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{spec.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AGENT TOUR NOTES (Redfin Vibe) */}
        {property.agent_notes && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-blue-600 p-1 shadow-2xl">
               <div className="rounded-[2.4rem] bg-white dark:bg-zinc-950 p-8 sm:p-10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-10 opacity-5">
                     <BadgeCheck className="h-40 w-40 text-blue-600" />
                  </div>
                  
                  <div className="relative z-10">
                     <div className="flex items-center gap-3 mb-6">
                        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border border-blue-200 dark:bg-blue-900/30 dark:border-blue-800">
                           <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <div>
                           <h4 className="text-lg font-black text-zinc-900 dark:text-zinc-50">Verified Agent Insights</h4>
                           <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Toured by {property.agent_notes.verified_by} on {new Date(property.agent_notes.tour_date).toLocaleDateString('id-ID')}</p>
                        </div>
                     </div>
                     
                     <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 shrink-0">Neighborhood Vibe</span>
                        <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{property.agent_notes.vibe}</p>
                     </div>

                     <div className="space-y-3">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Boots on the Ground Notes</p>
                        <ul className="space-y-3">
                           {property.agent_notes.hidden_details.map((detail, idx) => (
                             <li key={idx} className="flex gap-3 text-sm font-medium text-zinc-600 dark:text-zinc-400 leading-relaxed">
                               <div className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                               {detail}
                             </li>
                           ))}
                        </ul>
                     </div>
                  </div>
               </div>
            </div>
          </section>
        )}

        {/* Masterplan */}
        <section className="space-y-6">
           <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 flex items-center gap-3 uppercase tracking-tighter">
             <Layout className="h-6 w-6 text-blue-600" /> Masterplan & Denah
           </h3>
           <div className="relative aspect-video w-full overflow-hidden rounded-[2.5rem] bg-zinc-100 border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
              <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                 <Layers className="h-12 w-12 opacity-20" />
              </div>
              {property.masterplan_url && <Image src={property.masterplan_url} alt="Masterplan" fill className="object-cover" />}
           </div>
        </section>

        {/* Specs */}
        <section className="space-y-8">
           <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 flex items-center gap-3 uppercase tracking-tighter">
             <ShieldCheck className="h-6 w-6 text-green-600" /> Spesifikasi Bangunan
           </h3>
           <div className="grid gap-6 sm:grid-cols-2">
              {[
                { title: 'Struktur', desc: 'Beton Bertulang / Cakar Ayam' },
                { title: 'Dinding', desc: 'Bata Merah / Plester Aci / Jotun' },
                { title: 'Lantai', desc: 'Granit Tile 60x60 Premium' },
                { title: 'Sanitasi', desc: 'Toto / American Standard' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 border-l-2 border-blue-600 bg-white dark:bg-zinc-900/50 rounded-r-2xl shadow-sm">
                   <div className="space-y-1">
                      <p className="text-[8px] font-black text-zinc-400 uppercase tracking-[0.2em]">{item.title}</p>
                      <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{item.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Renovation Calculator (Rightmove Style) */}
        <section className="pt-10">
           <RenovationCalculator basePrice={property.harga} />
        </section>

        {/* Fractional Investment (Web3 Vibe) */}
        {property.fractional_investment && (
          <section className="pt-10">
            <FractionalInvestModule 
              propertyId={property.id} 
              propertyName={property.nama_proyek}
              totalShares={property.fractional_investment.total_shares}
              availableShares={property.fractional_investment.available_shares}
              pricePerShare={property.fractional_investment.price_per_share}
              estimatedYield={property.fractional_investment.estimated_annual_yield}
            />
          </section>
        )}

        {/* Location Map */}
        {property.location_coords && (
          <section className="space-y-6 pt-10 border-t border-zinc-100 dark:border-zinc-900">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 flex items-center gap-3 uppercase tracking-tighter">
                <MapPin className="h-6 w-6 text-red-500" /> Lokasi Strategis
              </h3>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{property.lokasi}</span>
            </div>
            <PropertyMap latitude={property.location_coords.latitude} longitude={property.location_coords.longitude} height="400px" />
          </section>
        )}

        {/* Mortgage Simulation */}
        <section className="pt-10"><MortgageSimulator propertyPrice={property.harga} propertyName={property.nama_proyek} developerWA={property.info_developer.kontak_wa} /></section>

        <div className="pt-10 border-t border-zinc-100 dark:border-zinc-900 flex items-center gap-4 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
          <div className="flex items-center gap-2"><Calendar className="h-4 w-4" /> Updated: {new Date(property.created_at).toLocaleDateString('id-ID')}</div>
        </div>
      </main>

      {/* CTA Funnel */}
      <div className="fixed bottom-8 left-0 right-0 z-40 px-6 sm:bottom-12">
        <div className="mx-auto max-w-2xl flex flex-col sm:flex-row gap-4 items-center">
          <button
            onClick={() => setIsBookingOpen(true)}
            className="flex-1 w-full flex items-center justify-center gap-3 h-20 rounded-[2.5rem] bg-zinc-900 text-white text-xl font-black shadow-2xl transition-all hover:bg-zinc-800 hover:scale-[1.02] active:scale-95 dark:bg-zinc-100 dark:text-zinc-900"
          >
            Jadwalkan Kunjungan <ArrowRight className="h-6 w-6" />
          </button>
          <a
            href={waLink} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center w-full sm:w-24 h-20 rounded-[2.5rem] bg-green-500 text-white shadow-2xl transition-all hover:bg-green-600 active:scale-95"
          >
            <MessageCircle className="h-8 w-8" />
          </a>
        </div>
      </div>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} propertyId={property.id} propertyName={property.nama_proyek} developerId={property.info_developer.id} />
      <ChatBubble context={{ property_name: property.nama_proyek, location: property.lokasi, price: property.harga, specs: property.spesifikasi }} developerWA={property.info_developer.kontak_wa} />
    </div>
  );
};
