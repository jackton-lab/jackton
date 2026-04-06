import React from 'react';
import { Search, Download, Filter, Sparkles, FilterX } from 'lucide-react';
import type { FollowUpStatus, DeveloperLead } from '@/types/database.types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeStatus: FollowUpStatus | 'all';
  onStatusChange: (status: FollowUpStatus | 'all') => void;
  dataToExport: DeveloperLead[];
}

/**
 * Filter Bar Komprehensif untuk Manajemen Leads.
 * Memungkinkan pencarian cepat, filter status, dan export data eksekutif.
 */
export const FilterBar = ({ 
  searchQuery, 
  onSearchChange, 
  activeStatus, 
  onStatusChange,
  dataToExport 
}: FilterBarProps) => {
  
  const handleExportCSV = () => {
    const headers = ['ID', 'Nama Klien', 'Nomor WA', 'Proyek', 'Skor AI', 'Sumber', 'Status', 'Tanggal Masuk', 'Ringkasan AI'];
    const csvContent = [
      headers.join(','),
      ...dataToExport.map(lead => [
        lead.id,
        `"${lead.nama_klien}"`,
        lead.nomor_wa,
        `"${lead.ketertarikan_proyek}"`,
        lead.lead_score || 0,
        lead.source || 'Marketplace',
        lead.status_follow_up,
        new Date(lead.created_at).toLocaleString('id-ID'),
        `"${lead.ai_summary || '-'}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `Jackton_Leads_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const statuses: { value: FollowUpStatus | 'all', label: string }[] = [
    { value: 'all', label: 'Semua Leads' },
    { value: 'new', label: 'New Leads' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'negotiation', label: 'Negosiasi' },
    { value: 'closed', label: 'Closed Deal' }
  ];

  return (
    <div className="space-y-6 rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 transition-all">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Pencarian spesifik berdasarkan nama klien..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 pl-12 pr-4 text-sm font-bold text-zinc-900 transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:bg-zinc-900"
          />
          {searchQuery && (
            <button 
              onClick={() => onSearchChange('')} 
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <FilterX className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Status Dropdown / Chips for desktop */}
          <div className="hidden xl:flex items-center gap-1 rounded-2xl border border-zinc-200 bg-zinc-50 p-1.5 dark:border-zinc-800 dark:bg-zinc-900">
            {statuses.map((status) => (
              <button
                key={status.value}
                onClick={() => onStatusChange(status.value)}
                className={`rounded-xl px-5 py-2 text-xs font-black uppercase tracking-widest transition-all ${
                  activeStatus === status.value
                    ? 'bg-white text-blue-600 shadow-md dark:bg-zinc-800 dark:text-blue-400'
                    : 'text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>

          {/* Mobile Select */}
          <div className="xl:hidden flex-1 relative">
             <Filter className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
             <select 
               value={activeStatus}
               onChange={(e) => onStatusChange(e.target.value as FollowUpStatus | 'all')}
               className="w-full appearance-none rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 pl-12 pr-4 text-xs font-black uppercase tracking-widest text-zinc-600 outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
             >
                {statuses.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
             </select>
          </div>

          <button
            onClick={handleExportCSV}
            className="group flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-6 py-3.5 text-xs font-black uppercase tracking-widest text-white shadow-xl shadow-zinc-900/10 transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 shrink-0"
          >
            <Download className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
            <span className="hidden sm:inline">Export AI Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
