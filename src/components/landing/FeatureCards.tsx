'use client';

import React from 'react';
import { Globe, ShieldCheck, Box, ArrowUpRight } from 'lucide-react';

interface FeatureItem {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  metric: string;
}

const features: FeatureItem[] = [
  {
    title: 'Nasional & Organik',
    description: 'Jangkau calon pembeli di seluruh Indonesia tanpa biaya iklan yang membengkak. Algoritma kami mengutamakan kualitas konten.',
    icon: Globe,
    color: 'text-blue-600',
    metric: 'Reach +400%'
  },
  {
    title: 'CRM Terintegrasi',
    description: 'Sistem manajemen leads otonom yang memangkas biaya operasional developer secara signifikan melalui asisten AI.',
    icon: ShieldCheck,
    color: 'text-green-600',
    metric: 'Opex -75%'
  },
  {
    title: '3D Virtual Tour Ready',
    description: 'Berikan pengalaman imersif 360° yang meyakinkan pembeli tanpa harus ke lokasi. Menghilangkan hambatan jarak.',
    icon: Box,
    color: 'text-purple-600',
    metric: 'Closing +30%'
  }
];

/**
 * Komponen Kartu Fitur Utama Jackton.
 * Menampilkan 3 pilar utama dengan interaksi hover premium dan data metrik.
 */
export const FeatureCards = () => {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
      {features.map((feature, i) => (
        <div 
          key={i}
          className="group relative rounded-[2.5rem] border border-zinc-200 bg-white p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:shadow-black/50"
        >
          <div className="absolute top-8 right-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <ArrowUpRight className="h-5 w-5 text-zinc-300" />
          </div>

          <div className={`mb-8 inline-flex rounded-3xl bg-zinc-50 p-5 dark:bg-zinc-900 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
            <feature.icon className={`h-10 w-10 ${feature.color}`} />
          </div>
          
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600">{feature.metric}</span>
            <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight leading-none">
              {feature.title}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 font-medium">
              {feature.description}
            </p>
          </div>

          <div className="mt-10 h-1 w-0 bg-blue-600 transition-all duration-700 group-hover:w-full rounded-full opacity-50" />
        </div>
      ))}
    </div>
  );
};
