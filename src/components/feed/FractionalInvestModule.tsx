'use client';

import React, { useState } from 'react';
import { PieChart, TrendingUp, ShieldCheck, Wallet, ArrowRight, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '@/utils/formatCurrency';

interface FractionalInvestModuleProps {
  propertyId: string;
  propertyName: string;
  totalShares: number;
  availableShares: number;
  pricePerShare: number;
  estimatedYield: number;
}

/**
 * Modul Investasi Pecahan (Real Estate Tokenization / Fractional Ownership).
 * Mengintegrasikan blockchain/tokenization vibe ke dalam pengalaman proptech.
 */
export const FractionalInvestModule = ({ 
  propertyId, propertyName, totalShares, availableShares, pricePerShare, estimatedYield 
}: FractionalInvestModuleProps) => {
  const [purchaseAmount, setPurchaseAmount] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalInvestment = purchaseAmount * pricePerShare;
  const projectedAnnualReturn = totalInvestment * (estimatedYield / 100);

  const handleInvest = () => {
    setIsProcessing(true);
    // Simulate Blockchain Smart Contract interaction
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="rounded-[2.5rem] bg-indigo-600 p-1 shadow-2xl animate-in zoom-in-95 duration-500">
         <div className="rounded-[2.4rem] bg-white dark:bg-zinc-950 p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
               <ShieldCheck className="h-40 w-40 text-indigo-600" />
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
               <div className="h-20 w-20 rounded-full bg-green-500 flex items-center justify-center text-white shadow-xl shadow-green-500/30 animate-bounce">
                  <CheckCircle2 className="h-10 w-10" />
               </div>
               <div>
                  <h4 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">Investasi Tereksekusi</h4>
                  <p className="mt-2 text-sm font-medium text-zinc-500">
                    Anda berhasil membeli {purchaseAmount} lot kepemilikan di {propertyName}. Kepemilikan tercatat aman secara digital.
                  </p>
               </div>
               <div className="w-full max-w-sm rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-6 text-left space-y-3">
                  <div className="flex justify-between">
                     <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Total Investasi</span>
                     <span className="text-sm font-black text-zinc-900 dark:text-zinc-50">{formatCurrency(totalInvestment)}</span>
                  </div>
                  <div className="flex justify-between">
                     <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Est. ROI / Tahun</span>
                     <span className="text-sm font-black text-green-600">+{formatCurrency(projectedAnnualReturn)}</span>
                  </div>
               </div>
               <button 
                 onClick={() => setIsSuccess(false)}
                 className="mt-4 rounded-xl bg-zinc-900 px-8 py-4 text-xs font-black text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900"
               >
                 Kembali ke Detail Properti
               </button>
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className="rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-purple-600 p-1 shadow-2xl transition-all hover:shadow-indigo-500/20">
      <div className="rounded-[2.4rem] bg-white dark:bg-zinc-950 p-8 sm:p-10 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <PieChart className="h-48 w-48 text-indigo-600" />
        </div>

        <div className="relative z-10">
           {/* Header */}
           <div className="flex items-start justify-between mb-8">
              <div className="flex items-center gap-4">
                 <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100 dark:bg-indigo-900/30 dark:border-indigo-800 shadow-inner">
                    <PieChart className="h-7 w-7" />
                 </div>
                 <div>
                    <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter flex items-center gap-2">
                       Fractional Ownership <Sparkles className="h-4 w-4 text-amber-500" />
                    </h3>
                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mt-1">Investasi Crowdfunding Aman</p>
                 </div>
              </div>
           </div>

           {/* Metrics Grid */}
           <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 p-5">
                 <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Harga Per Lot</p>
                 <p className="text-xl font-black text-zinc-900 dark:text-zinc-50 mt-1 tracking-tighter">{formatCurrency(pricePerShare, true)}</p>
              </div>
              <div className="rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 p-5">
                 <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Est. Annual Yield</p>
                 <div className="flex items-center gap-1.5 mt-1">
                    <TrendingUp className="h-4 w-4 text-indigo-600" />
                    <p className="text-xl font-black text-indigo-600 tracking-tighter">{estimatedYield}% / thn</p>
                 </div>
              </div>
           </div>

           {/* Availability Progress */}
           <div className="space-y-3 mb-10">
              <div className="flex justify-between text-xs font-bold text-zinc-500">
                 <span>Tersedia: {availableShares} Lot</span>
                 <span>Total: {totalShares} Lot</span>
              </div>
              <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                 <div 
                   className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                   style={{ width: `${((totalShares - availableShares) / totalShares) * 100}%` }}
                 />
              </div>
           </div>

           {/* Investment Calculator Form */}
           <div className="space-y-6 pt-8 border-t border-zinc-100 dark:border-zinc-900">
              <div className="flex items-center justify-between">
                 <label className="text-sm font-black text-zinc-900 dark:text-zinc-50">Jumlah Lot Pembelian</label>
                 <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-1">
                    <button onClick={() => setPurchaseAmount(Math.max(1, purchaseAmount - 1))} className="h-8 w-8 rounded-lg bg-white dark:bg-zinc-800 shadow-sm flex items-center justify-center font-bold text-zinc-500">-</button>
                    <span className="w-8 text-center font-black text-zinc-900 dark:text-zinc-50">{purchaseAmount}</span>
                    <button onClick={() => setPurchaseAmount(Math.min(availableShares, purchaseAmount + 1))} className="h-8 w-8 rounded-lg bg-white dark:bg-zinc-800 shadow-sm flex items-center justify-center font-bold text-zinc-500">+</button>
                 </div>
              </div>

              <div className="rounded-2xl bg-zinc-900 p-6 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xl relative overflow-hidden">
                 <div className="absolute -right-4 -bottom-4 opacity-10">
                    <Wallet className="h-24 w-24" />
                 </div>
                 <div className="relative z-10 flex items-end justify-between">
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Total Investasi</p>
                       <p className="text-3xl font-black mt-1 tracking-tighter">{formatCurrency(totalInvestment)}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black uppercase tracking-[0.2em] text-green-400 dark:text-green-600">Est. Profit/Thn</p>
                       <p className="text-sm font-black mt-1">+{formatCurrency(projectedAnnualReturn)}</p>
                    </div>
                 </div>
              </div>

              <button 
                onClick={handleInvest}
                disabled={isProcessing}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 text-sm font-black text-white shadow-xl shadow-indigo-600/30 transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-50"
              >
                {isProcessing ? (
                  <><Loader2 className="h-5 w-5 animate-spin" /> Memproses Smart Contract...</>
                ) : (
                  <>Mulai Investasi <ArrowRight className="h-4 w-4" /></>
                )}
              </button>
           </div>

           <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              <ShieldCheck className="h-3 w-3" /> Transaksi dilindungi secara hukum & enkripsi digital
           </div>
        </div>
      </div>
    </div>
  );
};
