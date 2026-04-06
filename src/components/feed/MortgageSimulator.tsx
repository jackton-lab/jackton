'use client';

import React, { useState, useMemo } from 'react';
import { calculateMortgage, findOptimalDP } from '@/utils/calculateMortgage';
import { formatCurrency } from '@/utils/formatCurrency';
import { Wallet, Calendar, Calculator, MessageSquare, Target, Sparkles } from 'lucide-react';

interface MortgageSimulatorProps {
  propertyPrice: number;
  propertyName: string;
  developerWA: string;
}

/**
 * Komponen Simulasi KPR Otomatis (The Financial Bridge).
 * Desain iOS Clean dengan fitur "Smart Budget Optimizer".
 */
export const MortgageSimulator = ({ propertyPrice, propertyName, developerWA }: MortgageSimulatorProps) => {
  const [dpPercent, setDpPercent] = useState(20);
  const [tenor, setTenor] = useState(20);
  const [interest, setInterest] = useState(5);
  const [targetBudget, setTargetBudget] = useState(5000000); // Default 5jt/bln

  const result = useMemo(() => {
    return calculateMortgage(propertyPrice, dpPercent, tenor, interest);
  }, [propertyPrice, dpPercent, tenor, interest]);

  const handleOptimize = () => {
    const optimalDP = findOptimalDP(propertyPrice, targetBudget, tenor, interest);
    setDpPercent(Math.min(80, optimalDP)); // Cap at 80% for realism
  };

  const waLink = `https://wa.me/${developerWA}?text=${encodeURIComponent(
    `Halo, saya tertarik dengan "${propertyName}" dan ingin berkonsultasi mengenai simulasi KPR (DP ${dpPercent}%, Tenor ${tenor} thn). Estimasi cicilan: ${formatCurrency(result.monthlyInstallment)}/bln.`
  )}`;

  return (
    <div className="rounded-[2.5rem] border border-zinc-200 bg-white/40 p-10 backdrop-blur-xl shadow-sm dark:border-zinc-800 dark:bg-zinc-950/40">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-blue-600 p-2.5 text-white shadow-lg shadow-blue-500/20">
            <Calculator className="h-6 w-6" />
          </div>
          <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">Financing Engine</h3>
        </div>
        
        {/* Smart Optimizer Input */}
        <div className="flex items-center gap-3 bg-zinc-100 p-1.5 rounded-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
           <div className="flex items-center gap-2 pl-3">
              <Target className="h-3.5 w-3.5 text-zinc-400" />
              <span className="text-[10px] font-black uppercase text-zinc-400">Budget:</span>
              <input 
                type="number"
                value={targetBudget}
                onChange={(e) => setTargetBudget(Number(e.target.value))}
                className="w-24 bg-transparent text-xs font-black outline-none"
              />
           </div>
           <button 
             onClick={handleOptimize}
             className="flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-[10px] font-black uppercase tracking-widest shadow-sm hover:bg-zinc-50 active:scale-95 dark:bg-zinc-800 dark:text-zinc-100"
           >
             <Sparkles className="h-3 w-3 text-blue-600" /> Optimize DP
           </button>
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-10">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <Wallet className="h-3.5 w-3.5" /> Uang Muka (DP): {dpPercent}%
              </label>
              <span className="text-sm font-black text-zinc-900 dark:text-zinc-50">
                {formatCurrency((dpPercent / 100) * propertyPrice, true)}
              </span>
            </div>
            <input
              type="range" min="5" max="80" step="1" value={dpPercent}
              onChange={(e) => setDpPercent(Number(e.target.value))}
              className="h-1.5 w-full appearance-none rounded-full bg-zinc-100 accent-blue-600 dark:bg-zinc-800"
            />
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5" /> Jangka Waktu: {tenor} Tahun
              </label>
            </div>
            <input
              type="range" min="1" max="30" step="1" value={tenor}
              onChange={(e) => setTenor(Number(e.target.value))}
              className="h-1.5 w-full appearance-none rounded-full bg-zinc-100 accent-blue-600 dark:bg-zinc-800"
            />
            <div className="flex justify-between text-[8px] font-black text-zinc-400 uppercase tracking-widest">
              <span>1 Year</span>
              <span>15 Years</span>
              <span>30 Years</span>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Suku Bunga Efektif: {interest}%</label>
            </div>
            <input
              type="range" min="1" max="15" step="0.1" value={interest}
              onChange={(e) => setInterest(Number(e.target.value))}
              className="h-1.5 w-full appearance-none rounded-full bg-zinc-100 accent-blue-600 dark:bg-zinc-800"
            />
          </div>
        </div>

        {/* Dynamic Results Card */}
        <div className="flex flex-col justify-between rounded-[2rem] bg-zinc-900 p-10 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <Calculator className="h-32 w-32" />
          </div>
          <div className="relative z-10 space-y-2">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Estimasi Angsuran</p>
            <h4 className="text-5xl font-black text-blue-400 dark:text-blue-600 tracking-tighter">
              {formatCurrency(result.monthlyInstallment)}
              <span className="text-base font-medium text-zinc-500 ml-2">/bln</span>
            </h4>
          </div>

          <div className="relative z-10 mt-10 space-y-5 border-t border-white/10 pt-8 dark:border-zinc-200">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Pinjaman Pokok</span>
              <span className="text-sm font-black">{formatCurrency(result.totalLoan, true)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Total Bunga (Est)</span>
              <span className="text-sm font-black text-red-400 dark:text-red-600">{formatCurrency(result.totalInterest, true)}</span>
            </div>
          </div>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 mt-10 flex items-center justify-center gap-3 rounded-2xl bg-white py-5 text-sm font-black text-zinc-900 transition-all hover:bg-zinc-100 active:scale-95 dark:bg-zinc-900 dark:text-white shadow-xl"
          >
            <MessageSquare className="h-5 w-5" />
            KONSULTASI KPR RESMI
          </a>
        </div>
      </div>
    </div>
  );
};
