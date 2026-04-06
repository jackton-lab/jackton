'use client';

import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { Download, TrendingUp, MapPin, DollarSign, Activity, Users, Globe2, Zap, Rocket, Star, TrendingDown, Percent } from 'lucide-react';
import { formatCurrency } from '@/utils/formatCurrency';
import { PropertyMap } from '@/components/ui/PropertyMap';
import type { DashboardAnalytics } from '@/services/dashboard/analytics';

interface AnalyticsChartsProps {
  data: DashboardAnalytics;
  isLoading: boolean;
}

/**
 * Dasbor Analitik Developer (The Visionary Insight).
 * Upgrade: Investor Mode Toggle & ROI Yield Analysis.
 */
export const AnalyticsCharts = ({ data, isLoading }: AnalyticsChartsProps) => {
  const [isInvestorMode, setIsInvestorMode] = useState(false);

  const handleDownloadReport = () => {
    const reportContent = `Laporan Eksekutif: Rev ${data.totalRevenue}, Conv ${data.conversionRate}%, ROI ${data.investorInsights?.avgROI}%`;
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'Jackton_Executive_Report.txt'; link.click();
  };

  if (isLoading) return <div className="space-y-6"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{[...Array(4)].map((_, i) => <div key={i} className="h-32 rounded-[2rem] border border-zinc-200 bg-white p-6 animate-pulse dark:border-zinc-800 dark:bg-zinc-900/50" />)}</div></div>;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div className="flex items-center gap-4">
           <div className="h-14 w-14 rounded-2xl bg-zinc-900 flex items-center justify-center text-white dark:bg-zinc-100 dark:text-zinc-900"><Rocket className="h-7 w-7" /></div>
           <div><h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">Executive Intelligence</h3><p className="text-sm font-medium text-zinc-500">National property performance metrics.</p></div>
        </div>
        <div className="flex items-center gap-3">
           <button onClick={() => setIsInvestorMode(!isInvestorMode)} className={`px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${isInvestorMode ? 'bg-blue-600 text-white shadow-xl' : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900'}`}>
              {isInvestorMode ? 'Investor Mode Active' : 'Enable Investor Mode'}
           </button>
           <button onClick={handleDownloadReport} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-6 py-3.5 text-sm font-black text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xl"><Download className="h-4 w-4" /> Export</button>
        </div>
      </div>

      {/* Primary Metrics */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: isInvestorMode ? 'Avg. ROI Yield' : 'Estimated Revenue', val: isInvestorMode ? `${data.investorInsights?.avgROI}%` : formatCurrency(data.totalRevenue, true), icon: isInvestorMode ? Percent : DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: isInvestorMode ? 'Capital Gain' : 'Conversion Rate', val: isInvestorMode ? `${data.investorInsights?.capitalGain}%` : `${data.conversionRate}%`, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: isInvestorMode ? 'Occupancy' : 'Lead Velocity', val: isInvestorMode ? `${data.investorInsights?.occupancyRate}%` : `${data.leadVelocity} Days`, icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Market Interest', val: 'High', icon: Activity, color: 'text-red-600', bg: 'bg-red-50' },
        ].map((m, i) => (
          <div key={i} className="rounded-[2.5rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 transition-all hover:shadow-md">
            <div className="flex items-center gap-3 mb-4"><div className={`rounded-2xl ${m.bg} p-2 ${m.color} dark:bg-zinc-900`}><m.icon className="h-5 w-5" /></div><span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{m.label}</span></div>
            <p className="text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">{m.val}</p>
          </div>
        ))}
      </div>

      {/* Charts Area */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[3rem] border border-zinc-200 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between mb-12">
             <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-[0.2em] flex items-center gap-3"><Users className="h-5 w-5 text-blue-600" /> {isInvestorMode ? 'Market Appreciation' : 'Growth Convergence'}</h4>
             <div className="flex gap-6">
                <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-blue-600"/> <span className="text-[10px] font-bold text-zinc-400 uppercase">Trend A</span></div>
                <div className="flex items-center gap-2"><div className="h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-100"/> <span className="text-[10px] font-bold text-zinc-400 uppercase">Trend B</span></div>
             </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.salesTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs><linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/><stop offset="95%" stopColor="#2563eb" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f4" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#a1a1aa' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#a1a1aa' }} />
                <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="leads" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorLeads)" />
                <Area type="monotone" dataKey="sales" stroke="#18181b" strokeWidth={4} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-1 rounded-[3rem] border border-zinc-200 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
           <h4 className="mb-10 text-sm font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-[0.2em] flex items-center gap-3"><Star className="h-5 w-5 text-amber-500" /> {isInvestorMode ? 'ROI Rankings' : 'Top Performing'}</h4>
           <div className="space-y-8">
              {data.topProjects.map((p, i) => (
                <div key={i} className="flex flex-col gap-2">
                   <div className="flex justify-between items-center"><span className="text-sm font-black text-zinc-900 dark:text-zinc-100 truncate">{p.name}</span><span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-full">{isInvestorMode ? `Yield ${8+i}%` : `${p.bookings} Deals`}</span></div>
                   <p className="text-lg font-bold text-zinc-400 tracking-tighter">{formatCurrency(p.revenue, true)}</p>
                   <div className="h-1 w-full bg-zinc-50 dark:bg-zinc-900 rounded-full overflow-hidden"><div className="h-full bg-zinc-900 dark:bg-zinc-100" style={{ width: `${(p.bookings / (data.topProjects[0]?.bookings || 1)) * 100}%` }} /></div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="space-y-6 pt-10 border-t border-zinc-100 dark:border-zinc-900">
         <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-[0.2em] flex items-center gap-3"><Globe2 className="h-5 w-5 text-blue-600" /> National Market Heatmap</h4>
            <span className="text-[10px] font-black text-green-500 uppercase tracking-widest px-4 py-1.5 bg-green-500/10 rounded-full border border-green-500/20">Live Spatial Feed Active</span>
         </div>
         <PropertyMap mode="heatmap" height="550px" />
      </div>
    </div>
  );
};
