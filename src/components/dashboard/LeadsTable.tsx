'use client';

import React, { useState } from 'react';
import type { DeveloperLead } from '@/types/database.types';
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Sparkles, MessageSquare, History, Phone } from 'lucide-react';

interface LeadsTableProps {
  leads: DeveloperLead[];
}

/**
 * Tabel Prospek (Leads) dengan Integrasi Detail AI & Chat Logs.
 * Upgrade: Ditambahkan tab untuk melihat riwayat percakapan AI Concierge.
 */
export const LeadsTable = ({ leads }: LeadsTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'insight' | 'chat'>('insight');
  const itemsPerPage = 10;

  const totalPages = Math.ceil(leads.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedLeads = leads.slice(startIndex, startIndex + itemsPerPage);

  const getWhatsAppLink = (phone: string, name: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Halo ${name}, saya dari pengembang ingin menindaklanjuti minat Anda.`)}`;
  };

  return (
    <div className="overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800">
          <thead className="bg-zinc-50 dark:bg-zinc-900/50">
            <tr>
              <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-zinc-400">Peminat</th>
              <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-zinc-400">Unit Proyek</th>
              <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-zinc-400">Score</th>
              <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-zinc-400">Status</th>
              <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-zinc-400">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
            {leads.length === 0 ? (
              <tr><td colSpan={5} className="px-8 py-20 text-center text-sm text-zinc-500 italic">No prospects found.</td></tr>
            ) : (
              paginatedLeads.map((lead) => (
                <React.Fragment key={lead.id}>
                  <tr 
                    className={`group cursor-pointer transition-all ${expandedId === lead.id ? 'bg-blue-50/30 dark:bg-blue-900/10' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/30'}`}
                    onClick={() => setExpandedId(expandedId === lead.id ? null : lead.id)}
                  >
                    <td className="whitespace-nowrap px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-2xl flex items-center justify-center border transition-all ${expandedId === lead.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'}`}>
                           {expandedId === lead.id ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-black text-zinc-900 dark:text-zinc-50">{lead.nama_klien}</span>
                          <span className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">{lead.source || 'Marketplace'}</span>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-8 py-6 text-sm font-bold text-zinc-600 dark:text-zinc-400">{lead.ketertarikan_proyek}</td>
                    <td className="whitespace-nowrap px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-16 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-1000 ${(lead.lead_score || 0) >= 8 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${(lead.lead_score || 5) * 10}%` }} />
                        </div>
                        <span className="text-xs font-black text-zinc-900 dark:text-zinc-50">{lead.lead_score || 5}</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-8 py-6">
                      <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-tighter ${
                        lead.status_follow_up === 'closed' ? 'bg-green-50 text-green-600' : lead.status_follow_up === 'new' ? 'bg-blue-50 text-blue-600' : 'bg-zinc-100 text-zinc-600'
                      }`}>{lead.status_follow_up}</span>
                    </td>
                    <td className="whitespace-nowrap px-8 py-6 text-right">
                      <a href={getWhatsAppLink(lead.nomor_wa, lead.nama_klien)} target="_blank" className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-black text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900" onClick={(e) => e.stopPropagation()}>
                        <Phone className="h-3.5 w-3.5" /> Follow Up
                      </a>
                    </td>
                  </tr>
                  {expandedId === lead.id && (
                    <tr className="bg-zinc-50/50 dark:bg-zinc-900/30">
                      <td colSpan={5} className="px-12 py-10">
                        <div className="space-y-8 animate-in fade-in slide-in-from-top-2 duration-500">
                           {/* Sub-tabs */}
                           <div className="flex gap-6 border-b border-zinc-200 dark:border-zinc-800">
                              <button onClick={() => setActiveSubTab('insight')} className={`pb-4 text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'insight' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-zinc-400 hover:text-zinc-600'}`}>AI Intelligence</button>
                              <button onClick={() => setActiveSubTab('chat')} className={`pb-4 text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'chat' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-zinc-400 hover:text-zinc-600'}`}>Concierge Logs</button>
                           </div>

                           {activeSubTab === 'insight' ? (
                             <div className="grid gap-10 md:grid-cols-2">
                                <div className="space-y-4">
                                   <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600"><Sparkles className="h-3 w-3" /> Executive Summary</div>
                                   <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 italic">"{lead.ai_summary || `Profil ${lead.nama_klien} menunjukkan intensitas tinggi pada ${lead.ketertarikan_proyek}. Potensi konversi premium.`}"</p>
                                </div>
                                <div className="space-y-4">
                                   <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400"><History className="h-3 w-3" /> System Logs</div>
                                   <div className="grid grid-cols-2 gap-4">
                                      <div><p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">WhatsApp</p><p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{lead.nomor_wa}</p></div>
                                      <div><p className="text-[8px] font-black text-zinc-400 uppercase tracking-widest">Joined At</p><p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{new Date(lead.created_at).toLocaleDateString('id-ID')}</p></div>
                                   </div>
                                </div>
                             </div>
                           ) : (
                             <div className="space-y-4">
                                {lead.chat_log ? (
                                  <div className="space-y-3">
                                     {lead.chat_log.map((msg, i) => (
                                       <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                          <div className={`max-w-[70%] rounded-xl px-4 py-2 text-xs font-medium ${msg.role === 'user' ? 'bg-zinc-100 text-zinc-900' : 'bg-blue-600 text-white'}`}>{msg.content}</div>
                                       </div>
                                     ))}
                                  </div>
                                ) : (
                                  <div className="py-10 text-center border-2 border-dashed border-zinc-100 dark:border-zinc-800 rounded-3xl">
                                     <MessageSquare className="mx-auto h-8 w-8 text-zinc-200 mb-3" />
                                     <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">No active concierge session found</p>
                                  </div>
                                )}
                             </div>
                           )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-8 py-5 dark:border-zinc-800 dark:bg-zinc-900/50">
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Page {currentPage} of {totalPages}</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-500 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 transition-all"><ChevronLeft className="h-4 w-4" /></button>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-500 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950 transition-all"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
};
