import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Zap, ShieldCheck, Globe2, Search, TrendingDown, Users2, Quote, CheckCircle } from 'lucide-react';
import { FeatureCards } from '@/components/landing/FeatureCards';

/**
 * The Universal Landing Page Jackton.
 * Platform Proptech Social Commerce: Instagram x LinkedIn untuk Properti.
 * Upgrade: Immersive Visuals, Testimonial Wall, and AI-Driven Hero.
 */
export default function LandingPage() {
  return (
    <div className="relative isolate min-h-screen bg-zinc-50 dark:bg-black overflow-hidden">
      {/* Dynamic Background Mesh Gradient */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-200 to-white opacity-40 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem] dark:from-blue-900/20 dark:to-zinc-900" />
      </div>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 sm:pb-32 lg:flex lg:items-center lg:py-40">
        <div className="mx-auto max-w-2xl shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8 animate-in fade-in slide-in-from-left-4 duration-1000">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 ring-1 ring-inset ring-blue-600/20 mb-10">
            <Zap className="h-3.5 w-3.5" />
            Social Commerce Engine V2
          </div>
          
          <h1 className="text-5xl font-black tracking-tight text-zinc-900 sm:text-7xl dark:text-zinc-50 leading-[1.05] tracking-tighter">
            Revolusi Properti <span className="text-blue-600">Tanpa Distraksi.</span>
          </h1>
          
          <p className="mt-8 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-lg font-medium">
            Satu ekosistem yang menggabungkan visual Instagram dengan kredibilitas LinkedIn. Pangkas Opex hingga 5x lipat dan jangkau pasar nasional secara organik.
          </p>
          
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/feed"
              className="group relative flex items-center justify-center rounded-full bg-zinc-900 px-10 py-5 text-sm font-black text-white shadow-2xl transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900"
            >
              Eksplorasi Properti
              <Sparkles className="ml-2 h-4 w-4 text-blue-400 group-hover:animate-pulse" />
            </Link>
            <Link
              href="/dashboard"
              className="group flex items-center gap-x-2 text-sm font-bold leading-6 text-zinc-900 dark:text-zinc-50 hover:text-blue-600 transition-colors"
            >
              Portal Developer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Floating Visual Asset - Simulated 3D */}
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="relative group">
             <div className="absolute -inset-10 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
             <div className="relative rounded-[4rem] bg-white p-4 shadow-2xl dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 animate-in zoom-in-95 duration-1000">
                <div className="overflow-hidden rounded-[3.5rem] aspect-[4/5] w-[350px] sm:w-[450px]">
                   <img src="https://images.unsplash.com/photo-1600585154340-be6199f74209?q=80&w=2070&auto=format&fit=crop" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Premium Unit" />
                </div>
                {/* Floating Micro-UI Cards */}
                <div className="absolute -left-10 top-20 p-6 rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl border border-white/20 dark:bg-black/80 animate-bounce [animation-duration:4s]">
                   <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center text-white"><CheckCircle className="h-5 w-5" /></div>
                      <div>
                         <p className="text-[10px] font-black uppercase text-zinc-400">Sold Out</p>
                         <p className="text-sm font-bold">The Alton Unit A1</p>
                      </div>
                   </div>
                </div>
                <div className="absolute -right-6 bottom-32 p-6 rounded-3xl bg-blue-600 text-white shadow-2xl animate-bounce [animation-duration:5s] [animation-delay:1s]">
                   <p className="text-[10px] font-black uppercase opacity-60">High Intent Lead</p>
                   <p className="text-sm font-bold">New Booking Received</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Trusted Brands Marquee */}
      <section className="py-12 border-y border-zinc-100 dark:border-zinc-900 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
             {['Ciputra', 'Sinar Mas', 'Agung Sedayu', 'Summarecon', 'Pakuwon', 'Lippo'].map(brand => (
               <span key={brand} className="text-xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase">{brand}</span>
             ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="relative py-24 sm:py-40 bg-white dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-3xl text-center mb-32">
            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-blue-600 mb-6">Built for Exponential Growth</h2>
            <p className="text-4xl font-black tracking-tight text-zinc-900 sm:text-7xl dark:text-zinc-50 leading-[1.05] tracking-tighter">
              Pangkas Opex, <br />Dominasi Pasar.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            {[
              { 
                title: 'Pure Organik', 
                desc: 'Hilangkan ketergantungan pada iklan berbayar yang membakar profit. Fokus pada kredibilitas visual nyata.',
                icon: Globe2,
                label: 'National Reach'
              },
              { 
                title: 'Opex Killer', 
                desc: 'Otomasi CRM dan AI Office Team memungkinkan tim kecil mengelola inventory nasional skala masif.',
                icon: TrendingDown,
                label: 'Efficiency'
              },
              { 
                title: 'Conversion Focused', 
                desc: 'Sistem yang dirancang untuk mengubah atensi digital menjadi booking unit dalam hitungan menit.',
                icon: Users2,
                label: 'Transaction Ready'
              }
            ].map((prop, i) => (
              <div key={i} className="group relative p-12 rounded-[3rem] border border-zinc-100 transition-all duration-500 hover:bg-zinc-50 dark:border-zinc-900 dark:hover:bg-zinc-900/50 shadow-sm overflow-hidden">
                <div className="h-16 w-16 rounded-2xl bg-zinc-900 flex items-center justify-center text-white mb-12 group-hover:scale-110 transition-transform dark:bg-zinc-100 dark:text-zinc-900">
                  <prop.icon className="h-7 w-7" />
                </div>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-3">{prop.label}</p>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 mb-4">{prop.title}</h3>
                <p className="text-base text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center mb-24">
          <h2 className="text-4xl font-black tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-50 leading-tight tracking-tighter">
            Smart Infrastructure.
          </h2>
          <p className="mt-6 text-xl text-zinc-500 dark:text-zinc-400 font-medium">
            Jackton adalah partner strategis bagi pengembang yang siap bertransisi ke era digital otonom.
          </p>
        </div>
        <FeatureCards />
      </section>

      {/* Testimonial Wall - The Social Trust */}
      <section className="py-24 sm:py-40 bg-zinc-50 dark:bg-zinc-900/30">
         <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
               <div className="space-y-8">
                  <h3 className="text-4xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter leading-tight">Suara dari <br /><span className="text-blue-600">Industri Nasional.</span></h3>
                  <div className="p-10 rounded-[3rem] bg-white border border-zinc-100 shadow-xl dark:bg-zinc-950 dark:border-zinc-800">
                     <Quote className="h-10 w-10 text-blue-600/20 mb-6" />
                     <p className="text-xl font-medium text-zinc-700 dark:text-zinc-300 italic leading-relaxed">
                        "Jackton bukan sekadar portal iklan. Ini adalah instrumen bisnis yang memangkas biaya pemasaran kami hingga 70% sambil menjaga kualitas leads tetap tinggi."
                     </p>
                     <div className="mt-10 flex items-center gap-4 pt-8 border-t border-zinc-100 dark:border-zinc-900">
                        <div className="h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800" />
                        <div>
                           <p className="text-sm font-black">Marketing Director</p>
                           <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest leading-none mt-1">Top 5 National Developer</p>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="grid gap-6">
                  {[
                    { val: '400%', label: 'Organic Growth' },
                    { val: '5x', label: 'Admin Efficiency' },
                    { val: '24/7', label: 'AI Concierge Uptime' }
                  ].map((stat, i) => (
                    <div key={i} className="p-8 rounded-[2rem] bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xl flex items-center justify-between">
                       <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">{stat.label}</span>
                       <span className="text-4xl font-black tracking-tighter">{stat.val}</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Floating Shortcut */}
      <Link 
        href="/search"
        className="fixed bottom-10 right-10 z-[100] h-16 w-16 rounded-full bg-blue-600 text-white shadow-2xl shadow-blue-600/40 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group"
      >
        <Search className="h-6 w-6 group-hover:rotate-12 transition-transform" />
      </Link>

      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)] pointer-events-none" aria-hidden="true">
        <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-blue-100 to-zinc-200 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem] dark:from-blue-900/10 dark:to-zinc-900" />
      </div>
    </div>
  );
}
