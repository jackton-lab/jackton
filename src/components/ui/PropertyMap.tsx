'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Compass, Layers, Zap, Loader2, Users } from 'lucide-react';
import { getNationalHeatmap, type HeatmapPoint } from '@/services/analytics/heatmapData';

interface PropertyMapProps {
  latitude?: number;
  longitude?: number;
  interactive?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
  height?: string;
  mode?: 'single' | 'heatmap';
}

/**
 * Komponen Peta Interaktif Jackton.
 * Upgrade: Ditambahkan fetching data heatmap nasional untuk visualisasi real-time.
 */
export const PropertyMap = ({ 
  latitude = -6.2088, 
  longitude = 106.8456, 
  interactive = false, 
  onLocationSelect,
  height = '400px',
  mode = 'single'
}: PropertyMapProps) => {
  const [isSyncing, setIsSyncing] = useState(true);
  const [heatmapPoints, setHeatmapPoints] = useState<HeatmapPoint[]>([]);
  const [currentCoords, setCurrentCoords] = useState({ lat: latitude, lng: longitude });

  useEffect(() => {
    const init = async () => {
      if (mode === 'heatmap') {
        const data = await getNationalHeatmap();
        setHeatmapPoints(data);
      }
      setTimeout(() => setIsSyncing(false), 1500);
    };
    init();
  }, [mode]);

  const handleMapClick = () => {
    if (interactive && onLocationSelect) {
      const newLat = currentCoords.lat + (Math.random() - 0.5) * 0.01;
      const newLng = currentCoords.lng + (Math.random() - 0.5) * 0.01;
      setCurrentCoords({ lat: newLat, lng: newLng });
      onLocationSelect(newLat, newLng);
    }
  };

  return (
    <div 
      className={`relative overflow-hidden rounded-[3rem] border border-zinc-200 bg-zinc-50 shadow-inner flex flex-col items-center justify-center transition-all duration-700 dark:border-zinc-800 dark:bg-zinc-950 ${interactive ? 'cursor-crosshair' : ''}`} 
      style={{ height }}
      onClick={handleMapClick}
    >
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      
      {isSyncing ? (
        <div className="z-20 flex flex-col items-center gap-4 animate-in fade-in">
           <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600">Syncing Spatial Data...</p>
        </div>
      ) : mode === 'single' ? (
        <div className="z-10 flex flex-col items-center gap-6 text-center animate-in zoom-in-95 duration-700">
          <div className="relative">
             <div className="absolute -inset-10 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
             <div className="relative rounded-full bg-blue-600 p-5 shadow-2xl ring-[12px] ring-white dark:ring-zinc-900 transition-transform group-hover:scale-110 duration-500">
               <MapPin className="h-8 w-8 text-white fill-white/20" />
             </div>
          </div>
          <div>
            <h4 className="text-xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">Precision Spatial Core</h4>
            <div className="flex items-center justify-center gap-3 mt-2">
               <span className="px-3 py-1 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-[10px] font-black">LAT: {currentCoords.lat.toFixed(6)}</span>
               <span className="px-3 py-1 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-[10px] font-black">LNG: {currentCoords.lng.toFixed(6)}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="z-10 w-full h-full flex items-center justify-center p-10 relative">
           {/* Dynamic Heatmap Nodes */}
           {heatmapPoints.map((p, i) => (
             <div key={i} className="absolute rounded-full blur-[40px] animate-pulse opacity-60 transition-all duration-1000" 
                  style={{ 
                    width: 80 + (p.intensity * 100), 
                    height: 80 + (p.intensity * 100),
                    top: `${50 + (p.lat - latitude) * 100}%`,
                    left: `${50 + (p.lng - longitude) * 5}%`,
                    backgroundColor: p.intensity > 0.8 ? '#ef4444' : p.intensity > 0.6 ? '#3b82f6' : '#10b981',
                    animationDelay: `${i * 0.2}s`
                  }} />
           ))}
           
           <div className="relative z-20 rounded-[2.5rem] bg-white/40 p-10 backdrop-blur-3xl border border-white/20 shadow-2xl dark:bg-black/40 max-w-lg w-full text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                 <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl"><Layers className="h-6 w-6" /></div>
                 <h4 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">National Interest Map</h4>
              </div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Visualization of real-time search intensity across {heatmapPoints.length} key clusters.</p>
              <div className="mt-10 grid grid-cols-2 gap-6 pt-8 border-t border-zinc-200/50 dark:border-zinc-800/50">
                 <div className="text-left"><p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Active Streams</p><p className="text-2xl font-black text-zinc-900 dark:text-zinc-50">14,209</p></div>
                 <div className="text-right"><p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Hot Zone</p><p className="text-2xl font-black text-blue-600">Jakarta Selatan</p></div>
              </div>
           </div>
        </div>
      )}
      
      <div className="absolute bottom-8 left-8 right-8 z-10 flex items-center justify-between pointer-events-none">
         <div className="flex items-center gap-3 rounded-full bg-black/80 px-5 py-2.5 backdrop-blur-md border border-white/10 dark:bg-white/80 shadow-xl">
            <Compass className="h-4 w-4 text-blue-500 animate-spin-slow" /><span className="text-[10px] font-black uppercase tracking-[0.2em] text-white dark:text-zinc-900">Jackton Spatial Engine V4.0</span>
         </div>
      </div>
    </div>
  );
};
