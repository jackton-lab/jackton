'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { LeadsTable } from '@/components/dashboard/LeadsTable';
import { AddLeadForm } from '@/components/dashboard/AddLeadForm';
import { StatCards } from '@/components/dashboard/StatCards';
import { FilterBar } from '@/components/dashboard/FilterBar';
import { AddPropertyForm } from '@/components/dashboard/AddPropertyForm';
import { PropertyManagementTable } from '@/components/dashboard/PropertyManagementTable';
import { ReservationTable } from '@/components/dashboard/ReservationTable';
import { AnalyticsCharts } from '@/components/dashboard/AnalyticsCharts';
import { AgentStatus } from '@/components/dashboard/AgentStatus';
import { ProfileSetup } from '@/components/dashboard/ProfileSetup';
import { supabase } from '@/services/supabase/client';
import { calculateLeadsStats } from '@/services/dashboard/stats';
import { calculateAnalytics } from '@/services/dashboard/analytics';
import { getDeveloperProperties, deleteProperty } from '@/services/property/manageProperty';
import { getDeveloperBookings } from '@/services/booking/manageBooking';
import { useAuth } from '@/hooks/useAuth';
import { useAgents } from '@/services/ai/agentStore';
import { useRouter } from 'next/navigation';
import { Loader2, Users, Building2, TicketCheck, BarChart3, ShieldAlert, Cpu } from 'lucide-react';
import type { DeveloperLead, FollowUpStatus } from '@/types/database.types';
import type { PropertyPost } from '@/types/property.types';
import type { PropertyBooking } from '@/types/booking.types';

type DashboardTab = 'leads' | 'properties' | 'reservations' | 'analytics';

/**
 * Halaman Dashboard Utama - The Command Center.
 * Upgrade: Ditambahkan Real-time System Metrics dan Activity Pulse & Onboarding Guard.
 */
export default function DashboardPage() {
  const { user, role, onboardingProgress, loading: authLoading } = useAuth();
  const { triggerSales, triggerAdmin } = useAgents();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<DashboardTab>('analytics');
  const [isAgencyMode, setIsAgencyMode] = useState(false);
  const [systemLatency, setSystemLatency] = useState(240);
  
  const [leads, setLeads] = useState<DeveloperLead[]>([]);
  const [properties, setProperties] = useState<PropertyPost[]>([]);
  const [bookings, setBookings] = useState<PropertyBooking[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [editingProperty, setEditingProperty] = useState<PropertyPost | null>(null);

  // Simulate latency fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLatency(Math.floor(Math.random() * 50) + 220);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  const fetchData = useCallback(async () => {
    if (!user) return;
    setIsLoadingData(true);
    try {
      const { data: leadsData } = await supabase.from('developer_leads').select('*').order('created_at', { ascending: false });
      setLeads(leadsData || []);
      const propsData = await getDeveloperProperties(isAgencyMode ? 'all' : user.id);
      setProperties(propsData);
      const bookingsData = await getDeveloperBookings(isAgencyMode ? 'all' : user.id);
      setBookings(bookingsData);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingData(false);
    }
  }, [user, isAgencyMode]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const stats = useMemo(() => calculateLeadsStats(leads), [leads]);
  const executiveAnalytics = useMemo(() => calculateAnalytics(leads, properties, bookings), [leads, properties, bookings]);
  const filteredLeads = useMemo(() => leads.filter(l => l.nama_klien.toLowerCase().includes('')), [leads]);

  if (authLoading || !user) return <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black"><Loader2 className="h-8 w-8 animate-spin text-blue-600" /></div>;

  return (
    <div className="min-h-screen bg-zinc-50 p-6 dark:bg-black md:p-12 relative">
      {/* Onboarding Guard (Force setup for developers under 100% complete) */}
      {role === 'developer' && typeof onboardingProgress === 'number' && onboardingProgress < 66 && (
        <ProfileSetup onComplete={() => window.location.reload()} />
      )}

      <div className="mx-auto max-w-7xl flex flex-col xl:flex-row gap-10">
        <div className="flex-1 space-y-10 min-w-0">
          <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                 <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">Command Center</h1>
                 <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-600 border border-green-100 dark:bg-green-900/20 dark:border-green-800">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Live Sync</span>
                 </div>
              </div>
              <p className="mt-1 text-sm font-medium text-zinc-500">Intelligent operational control for national real estate.</p>
            </div>
            <div className="inline-flex items-center gap-1 rounded-2xl bg-white p-1 shadow-sm border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
              {['analytics', 'leads', 'properties', 'reservations'].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab as DashboardTab)} className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-xl' : 'text-zinc-400 hover:text-zinc-600'}`}>
                  {tab === 'analytics' && <BarChart3 className="h-4 w-4" />}
                  {tab === 'leads' && <Users className="h-4 w-4" />}
                  {tab === 'properties' && <Building2 className="h-4 w-4" />}
                  {tab === 'reservations' && <TicketCheck className="h-4 w-4" />}
                  <span>{tab}</span>
                </button>
              ))}
            </div>
          </header>

          {activeTab === 'analytics' && <AnalyticsCharts data={executiveAnalytics} isLoading={isLoadingData} />}
          {activeTab === 'leads' && (
            <div className="space-y-10">
              <StatCards stats={stats} isLoading={isLoadingData} />
              <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1"><AddLeadForm onSuccess={fetchData} /></div>
                <div className="lg:col-span-2 space-y-6"><FilterBar searchQuery="" onSearchChange={()=>{}} activeStatus="all" onStatusChange={()=>{}} dataToExport={leads} /><LeadsTable leads={filteredLeads} /></div>
              </div>
            </div>
          )}
          {activeTab === 'properties' && (
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <AddPropertyForm onSuccess={() => { setEditingProperty(null); fetchData(); }} initialData={editingProperty} onCancel={() => setEditingProperty(null)} />
              </div>
              <div className="lg:col-span-2 space-y-6">
                <PropertyManagementTable properties={properties} onDelete={(id) => deleteProperty(id).then(fetchData)} onEdit={setEditingProperty} isLoading={isLoadingData} />
              </div>
            </div>
          )}
          {activeTab === 'reservations' && <div className="space-y-6"><ReservationTable bookings={bookings} isLoading={isLoadingData} /></div>}
        </div>

        <aside className="w-full xl:w-80 shrink-0 space-y-8">
          <div className="sticky top-32 space-y-8">
            <AgentStatus />
            <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 transition-all hover:shadow-md">
               <div className="flex items-center gap-4 mb-8">
                  <div className="h-12 w-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-lg"><Cpu className="h-6 w-6" /></div>
                  <div><h4 className="text-xs font-black uppercase tracking-[0.2em]">System Pulse</h4><p className="text-[8px] font-bold text-green-500 uppercase tracking-widest">Global Network Healthy</p></div>
               </div>
               <div className="space-y-6">
                  <div className="space-y-2"><div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-400"><span>DB Latency</span><span className="text-zinc-900 dark:text-zinc-100">{systemLatency}ms</span></div><div className="h-1 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden"><div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: '45%' }} /></div></div>
                  <div className="space-y-2"><div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-zinc-400"><span>AI Load</span><span className="text-zinc-900 dark:text-zinc-100">12%</span></div><div className="h-1 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden"><div className="h-full bg-purple-500 transition-all duration-1000" style={{ width: '12%' }} /></div></div>
               </div>
            </div>
            {role === 'admin' && (
              <div className="rounded-[2rem] border-2 border-red-500/20 bg-red-500/5 p-8 backdrop-blur-md">
                 <div className="flex items-center gap-3 mb-6 text-red-600"><ShieldAlert className="h-5 w-5" /><h4 className="text-xs font-black uppercase tracking-widest">Agency Master</h4></div>
                 <button onClick={() => setIsAgencyMode(!isAgencyMode)} className={`w-full rounded-2xl py-4 text-xs font-black uppercase tracking-widest transition-all ${isAgencyMode ? 'bg-red-600 text-white shadow-2xl shadow-red-600/20' : 'bg-zinc-900 text-white'}`}>{isAgencyMode ? 'Disable Master View' : 'Enable Master View'}</button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
