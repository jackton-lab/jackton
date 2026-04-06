'use client';

import React, { useState } from 'react';
import { useAgents } from '@/services/ai/agentStore';
import { Megaphone, FileText, CheckCircle2, Loader2, Zap, ShieldCheck, ChevronDown, ChevronUp, Clock } from 'lucide-react';

/**
 * Komponen Indikator Tim Kantor AI.
 * Menampilkan status aktivitas background jobs agen dan histori otomasi (Proof of Work).
 */
export const AgentStatus = () => {
  const { marketing, sales, admin, compliance, taskHistory } = useAgents();
  const [showHistory, setShowHistory] = useState(true);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'thinking': return 'bg-blue-500 text-white animate-pulse';
      case 'success': return 'bg-green-500 text-white shadow-lg shadow-green-500/20';
      case 'error': return 'bg-red-500 text-white shadow-lg shadow-red-500/20';
      default: return 'bg-zinc-100 text-zinc-400 dark:bg-zinc-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'thinking': return <Loader2 className="h-4 w-4 animate-spin" />;
      case 'success': return <CheckCircle2 className="h-4 w-4" />;
      default: return <div className="h-2 w-2 rounded-full bg-current" />;
    }
  };

  const agents = [
    { name: 'Marketing Agent', state: marketing, icon: Megaphone },
    { name: 'Sales Agent', state: sales, icon: Zap },
    { name: 'Admin Agent', state: admin, icon: FileText },
    { name: 'Compliance Agent', state: compliance, icon: ShieldCheck },
  ];

  return (
    <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-widest leading-none">AI Office Team</h3>
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Autonomous Workforce</p>
        </div>
        <div className="flex h-2.5 w-2.5 relative">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500 shadow-sm shadow-green-500/50"></span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        {agents.map((agent, i) => (
          <div key={i} className="flex flex-col gap-3 rounded-2xl border border-zinc-50 p-3 dark:border-zinc-900 dark:bg-zinc-900/20 shadow-sm relative overflow-hidden group">
            <div className={`flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-500 ${getStatusColor(agent.state.status)}`}>
               {getStatusIcon(agent.state.status)}
            </div>
            <div>
              <h4 className="text-[10px] font-black text-zinc-900 dark:text-zinc-50 truncate uppercase tracking-widest leading-none">
                {agent.name.split(' ')[0]}
              </h4>
              <p className="text-[8px] font-bold text-zinc-400 mt-1 uppercase truncate tracking-tighter">{agent.state.status}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Task History Expander */}
      <div className="border-t border-zinc-100 pt-6 dark:border-zinc-900">
         <button 
           onClick={() => setShowHistory(!showHistory)}
           className="flex w-full items-center justify-between group px-1"
         >
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">Otomasi Terkini</span>
            {showHistory ? <ChevronUp className="h-3 w-3 text-zinc-300" /> : <ChevronDown className="h-3 w-3 text-zinc-300" />}
         </button>
         
         {showHistory && (
           <div className="mt-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300 overflow-y-auto max-h-[300px] no-scrollbar">
              {taskHistory.length === 0 ? (
                <p className="text-[10px] font-medium text-zinc-400 italic px-1">Belum ada tugas yang diselesaikan.</p>
              ) : (
                taskHistory.map(log => (
                  <div key={log.id} className="flex gap-3 items-start group/item">
                     <div className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.5)] group-hover/item:scale-125 transition-transform" />
                     <div className="flex-1 min-w-0 border-b border-zinc-50 dark:border-zinc-900 pb-3 last:border-none">
                        <p className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 leading-tight group-hover/item:text-blue-600 transition-colors">{log.action}</p>
                        <div className="flex items-center gap-1.5 mt-1.5 text-[8px] font-black text-zinc-400 uppercase tracking-widest">
                           <Clock className="h-2.5 w-2.5" />
                           {new Date(log.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                           <span className="text-zinc-300 dark:text-zinc-700">•</span>
                           <span className="text-blue-500/60 font-black">{log.agent.split(' ')[0]}</span>
                        </div>
                     </div>
                  </div>
                ))
              )}
           </div>
         )}
      </div>
    </div>
  );
};
