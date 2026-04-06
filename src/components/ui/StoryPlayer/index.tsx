'use client';

import React, { useState, useEffect } from 'react';
import { X, Play, Pause, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';

interface PropertyStoryProps {
  isOpen: boolean;
  onClose: () => void;
  mediaUrls: string[];
  propertyName: string;
}

/**
 * Story Player (Social Commerce Vibe).
 * Menampilkan konten visual vertikal imersif untuk tinjauan unit secara cepat.
 */
export const StoryPlayer = ({ isOpen, onClose, mediaUrls, propertyName }: PropertyStoryProps) => {
  const [currentIndex, setCurrentRef] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (!isOpen || isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < mediaUrls.length - 1) {
            setCurrentRef(currentIndex + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + 1;
      });
    }, 50); // 5 seconds per story slide

    return () => clearInterval(interval);
  }, [isOpen, currentIndex, isPaused, mediaUrls.length, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black animate-in fade-in duration-300">
      <div className="relative h-full w-full max-w-lg overflow-hidden sm:h-[90vh] sm:rounded-[3rem] sm:shadow-2xl">
        
        {/* Media Layer */}
        <div className="h-full w-full bg-zinc-900 flex items-center justify-center relative group" onClick={() => setIsPaused(!isPaused)}>
           <img 
             src={mediaUrls[currentIndex]} 
             className="h-full w-full object-cover" 
             alt=""
           />
           {isPaused && (
             <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <Play className="h-16 w-16 text-white opacity-80" />
             </div>
           )}
        </div>

        {/* Interaction Overlays */}
        <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
           {/* Top: Progress Bars */}
           <div className="space-y-4">
              <div className="flex gap-1.5 h-1">
                {mediaUrls.map((_, i) => (
                  <div key={i} className="flex-1 rounded-full bg-white/20 overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-100 ease-linear"
                      style={{ 
                        width: i === currentIndex ? `${progress}%` : i < currentIndex ? '100%' : '0%' 
                      }}
                    />
                  </div>
                ))}
              </div>
              
              <div className="flex items-center justify-between pointer-events-auto">
                 <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full border border-white/20 bg-black/20 backdrop-blur-md overflow-hidden flex items-center justify-center">
                       <span className="text-white font-black text-xs">J</span>
                    </div>
                    <p className="text-sm font-black text-white shadow-sm">{propertyName}</p>
                 </div>
                 <div className="flex items-center gap-2">
                    <button onClick={() => setIsMuted(!isMuted)} className="p-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-white">
                       {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                    <button onClick={onClose} className="p-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-white">
                       <X className="h-4 w-4" />
                    </button>
                 </div>
              </div>
           </div>

           {/* Bottom: Caption */}
           <div className="pointer-events-auto pb-10">
              <div className="rounded-[2rem] bg-white/10 backdrop-blur-xl border border-white/10 p-6 space-y-4">
                 <p className="text-white font-bold text-lg leading-tight">Visualisasi unit {propertyName} dalam resolusi 4K. Kualitas tanpa kompromi.</p>
                 <button className="w-full rounded-2xl bg-white py-4 text-xs font-black uppercase tracking-widest text-zinc-900 transition-all hover:bg-zinc-100 active:scale-95">
                    Jadwalkan Visit Sekarang
                 </button>
              </div>
           </div>
        </div>

        {/* Navigation Zones */}
        <div className="absolute inset-y-0 left-0 w-1/4 z-10" onClick={(e) => { e.stopPropagation(); setCurrentRef(Math.max(0, currentIndex - 1)); setProgress(0); }} />
        <div className="absolute inset-y-0 right-0 w-1/4 z-10" onClick={(e) => { e.stopPropagation(); if(currentIndex < mediaUrls.length - 1) { setCurrentRef(currentIndex + 1); setProgress(0); } }} />
      </div>
    </div>
  );
};
