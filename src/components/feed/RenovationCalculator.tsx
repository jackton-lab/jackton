'use client';

import React, { useState } from 'react';
import { Wrench, ArrowRight, TrendingUp, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { formatCurrency } from '@/utils/formatCurrency';

interface RenovationCalculatorProps {
  basePrice: number;
}

const RENOVATION_OPTIONS = [
  { id: 'kitchen', label: 'Dapur Modern (Smart Kitchen)', cost: 150000000, valueAddMultiplier: 1.15, icon: '🍳' },
  { id: 'pool', label: 'Kolam Renang Pribadi', cost: 250000000, valueAddMultiplier: 1.25, icon: '🏊' },
  { id: 'solar', label: 'Panel Surya & Green Tech', cost: 85000000, valueAddMultiplier: 1.08, icon: '☀️' },
  { id: 'smart_home', label: 'Full Smart Home Integration', cost: 45000000, valueAddMultiplier: 1.05, icon: '📱' },
];

/**
 * Kalkulator Potensi Renovasi (Rightmove Style).
 * Menghitung estimasi Return on Investment (ROI) dari perbaikan properti.
 */
export const RenovationCalculator = ({ basePrice }: RenovationCalculatorProps) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const toggleOption = (id: string) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const totalCost = selected.reduce((sum, id) => {
    const opt = RENOVATION_OPTIONS.find(o => o.id === id);
    return sum + (opt?.cost || 0);
  }, 0);

  // Perhitungan compounding multiplier
  const finalValue = selected.reduce((currentValue, id) => {
    const opt = RENOVATION_OPTIONS.find(o => o.id === id);
    // Simple logic: Base Price + Cost, then apply market premium multiplier
    return (currentValue + (opt?.cost || 0)) * (1 + ((opt?.valueAddMultiplier || 1) - 1) * 0.5); // 50% realization of potential
  }, basePrice);

  const potentialProfit = finalValue - (basePrice + totalCost);

  return (
    <div className="rounded-[2.5rem] border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 overflow-hidden transition-all duration-500">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-8 sm:p-10 text-left hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
      >
        <div className="flex items-center gap-4">
           <div className="h-12 w-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 dark:bg-amber-900/30">
              <Wrench className="h-6 w-6" />
           </div>
           <div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter flex items-center gap-2">
                Value-Add Potential <Sparkles className="h-4 w-4 text-amber-500" />
              </h3>
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1">Simulasi Peningkatan Harga Pasar</p>
           </div>
        </div>
        {isOpen ? <ChevronUp className="h-6 w-6 text-zinc-400" /> : <ChevronDown className="h-6 w-6 text-zinc-400" />}
      </button>

      {isOpen && (
        <div className="px-8 pb-8 sm:px-10 sm:pb-10 pt-0 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="grid gap-4 sm:grid-cols-2 mb-8">
             {RENOVATION_OPTIONS.map(opt => {
               const isSelected = selected.includes(opt.id);
               return (
                 <button 
                   key={opt.id}
                   onClick={() => toggleOption(opt.id)}
                   className={`flex items-start gap-4 p-4 rounded-2xl border text-left transition-all ${
                     isSelected 
                       ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20' 
                       : 'border-zinc-100 hover:border-amber-300 bg-white dark:bg-zinc-900 dark:border-zinc-800'
                   }`}
                 >
                    <span className="text-2xl">{opt.icon}</span>
                    <div>
                       <p className={`text-sm font-black ${isSelected ? 'text-amber-900 dark:text-amber-100' : 'text-zinc-900 dark:text-zinc-50'}`}>
                         {opt.label}
                       </p>
                       <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">
                         Est. Biaya: {formatCurrency(opt.cost)}
                       </p>
                    </div>
                 </button>
               );
             })}
          </div>

          <div className="rounded-[2rem] bg-zinc-900 p-8 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <TrendingUp className="h-32 w-32" />
             </div>
             
             <div className="grid grid-cols-2 gap-8 relative z-10">
                <div>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Nilai Awal + Biaya</p>
                   <p className="text-2xl font-black mt-1 text-zinc-300 dark:text-zinc-600 tracking-tighter">
                     {formatCurrency(basePrice + totalCost, true)}
                   </p>
                </div>
                <div>
                   <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500">Est. Nilai Pasar Baru</p>
                   <p className="text-3xl sm:text-4xl font-black mt-1 text-white dark:text-zinc-900 tracking-tighter">
                     {formatCurrency(finalValue, true)}
                   </p>
                </div>
             </div>

             {potentialProfit > 0 && (
               <div className="mt-8 pt-6 border-t border-white/10 dark:border-black/10 flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                     <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/20 text-green-500">
                        <TrendingUp className="h-3 w-3" />
                     </div>
                     <span className="text-xs font-black uppercase tracking-widest text-green-400 dark:text-green-600">Potential Profit</span>
                  </div>
                  <span className="text-xl font-black text-green-400 dark:text-green-600">
                    +{formatCurrency(potentialProfit)}
                  </span>
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
};
