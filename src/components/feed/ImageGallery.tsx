'use client';

import React, { useState } from 'react';
import { X, Box, Info } from 'lucide-react';

interface ImageGalleryProps {
  imageUrls: string[];
  propertyName?: string;
  propertyPrice?: string;
}

/**
 * Komponen Galeri Gambar Interaktif dengan Desain iOS Modern.
 * Menampilkan grid foto dan Lightbox modal dengan Floating Detail Caption.
 */
export const ImageGallery = ({ imageUrls, propertyName, propertyPrice }: ImageGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [is3DMode, setIs3DMode] = useState(false);

  const displayImages = imageUrls.length > 0 
    ? imageUrls 
    : ['https://images.unsplash.com/photo-1600585154340-be6199f74209?q=80&w=2070&auto=format&fit=crop'];

  return (
    <div className="space-y-4">
      {/* Gallery Grid */}
      <div className="grid grid-cols-4 grid-rows-2 gap-3 h-[400px] sm:h-[500px]">
        <div 
          onClick={() => setSelectedImage(0)}
          className="col-span-4 sm:col-span-3 row-span-2 relative overflow-hidden rounded-[2.5rem] cursor-pointer group shadow-lg"
        >
          <img src={displayImages[0]} alt="Main" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          <button 
            onClick={(e) => { e.stopPropagation(); setIs3DMode(true); }}
            className="absolute bottom-6 right-6 flex items-center gap-2 rounded-full bg-white/30 backdrop-blur-xl border border-white/40 px-6 py-3 text-sm font-black text-white shadow-2xl transition-all hover:bg-white hover:text-zinc-900 active:scale-95"
          >
            <Box className="h-4 w-4" /> Tur 3D Virtual
          </button>
        </div>

        <div className="hidden sm:grid col-span-1 row-span-2 gap-3">
          {displayImages.slice(1, 3).map((url, i) => (
            <div key={i} onClick={() => setSelectedImage(i + 1)} className="relative overflow-hidden rounded-[1.5rem] cursor-pointer group shadow-md">
              <img src={url} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>
          ))}
          <div onClick={() => setSelectedImage(0)} className="relative overflow-hidden rounded-[1.5rem] bg-zinc-100 flex items-center justify-center border-2 border-dashed border-zinc-200 cursor-pointer hover:bg-zinc-200 transition-colors dark:bg-zinc-900 dark:border-zinc-800">
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">LIHAT SEMUA</span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-10 backdrop-blur-md animate-in fade-in duration-300">
          <button onClick={() => setSelectedImage(null)} className="absolute top-8 right-8 z-[110] rounded-full bg-white/10 p-3 text-white transition-all hover:bg-white/20">
            <X className="h-6 w-6" />
          </button>
          <div className="relative w-full max-w-5xl h-full flex items-center justify-center">
            <img src={displayImages[selectedImage]} className="max-w-full max-h-full rounded-2xl shadow-2xl animate-in zoom-in-95 duration-300" alt="Preview" />
            
            {/* Dynamic Detail Caption */}
            {(propertyName || propertyPrice) && (
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-sm p-6 rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl text-center">
                 <h5 className="text-white font-black text-lg tracking-tight truncate">{propertyName}</h5>
                 <p className="text-blue-400 font-bold text-sm mt-1">{propertyPrice}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3D Modal (Remains the same placeholder) */}
      {is3DMode && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950 p-6 backdrop-blur-2xl">
          <div className="relative w-full max-w-5xl aspect-video rounded-3xl bg-zinc-900 overflow-hidden border border-zinc-800 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <div className="flex items-center gap-3"><Box className="h-6 w-6 text-blue-500" /><h3 className="text-lg font-bold text-white">Pratinjau Tur 3D</h3></div>
              <button onClick={() => setIs3DMode(false)} className="rounded-full bg-zinc-800 p-2 text-zinc-400 hover:text-white"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 relative flex items-center justify-center bg-black overflow-hidden">
               <img src={displayImages[0]} className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm scale-110" />
               <div className="z-10 text-center space-y-6 max-w-md px-6">
                 <div className="mx-auto h-20 w-20 rounded-full border-4 border-blue-500/30 border-t-blue-500 animate-spin" />
                 <div className="space-y-2"><h4 className="text-2xl font-black text-white leading-tight">Menyiapkan Tur Virtual...</h4><p className="text-zinc-500 text-sm">Sistem sedang merender tampilan 360°.</p></div>
               </div>
            </div>
            <div className="p-4 bg-zinc-900/50 text-center"><span className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">POWERED BY JACKTON 3D ENGINE</span></div>
          </div>
        </div>
      )}
    </div>
  );
};
