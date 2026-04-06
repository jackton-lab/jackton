'use client';

import React from 'react';
import { Users, UserPlus, Handshake, CheckCircle, TrendingUp } from 'lucide-react';
import type { DashboardStats } from '@/services/dashboard/stats';

interface StatCardsProps {
  stats: DashboardStats;
  isLoading: boolean;
}

/**
 * Kartu Statistik Performa (The KPI Dashboard).
 * Menampilkan pencapaian vs target dengan estetika iOS Clean.
 */
export const StatCards = ({ stats, isLoading }: StatCardsProps) => {
  const items = [
    { label: 'Total Leads', metric: stats.totalLeads, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'New Leads', metric: stats.newLeads, icon: UserPlus, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Negotiation', metric: stats.inNegotiation, icon: Handshake, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'Closed Deals', metric: stats.closedDeals, icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="animate-pulse rounded-3xl border border-zinc-200 bg-white/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div className="flex items-center justify-between">
              <div className="h-4 w-20 rounded bg-zinc-200 dark:bg-zinc-800"></div>
              <div className="h-8 w-8 rounded-lg bg-zinc-200 dark:bg-zinc-800"></div>
            </div>
            <div className="mt-4 h-8 w-12 rounded bg-zinc-200 dark:bg-zinc-800"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <div 
          key={i} 
          className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{item.label}</span>
            <div className={`rounded-xl ${item.bg} p-2 dark:bg-zinc-900 shadow-sm`}>
              <item.icon className={`h-5 w-5 ${item.color}`} />
            </div>
          </div>
          
          <div className="mt-6 flex items-end justify-between">
            <div>
               <p className="text-3xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">
                 {item.metric.value}
               </p>
               <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Target: {item.metric.target}</p>
            </div>
            
            <div className="flex flex-col items-end gap-1">
               <div className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black ${
                 item.metric.percentage >= 80 ? 'bg-green-50 text-green-600' : 'bg-zinc-50 text-zinc-500'
               }`}>
                  <TrendingUp className="h-2.5 w-2.5" />
                  {item.metric.percentage}%
               </div>
               <div className="h-1 w-16 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      item.metric.percentage >= 80 ? 'bg-green-500' : 'bg-blue-500'
                    }`} 
                    style={{ width: `${item.metric.percentage}%` }}
                  />
               </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
