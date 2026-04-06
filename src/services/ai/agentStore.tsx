'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { runMarketingAgent, runSalesAgent, runAdminAgent, runComplianceAgent } from './officeTeam';

export type AgentStatusType = 'idle' | 'thinking' | 'success' | 'error';
export type AgentRole = 'marketing' | 'sales' | 'admin' | 'compliance';

interface TaskLog {
  id: string;
  agent: string;
  action: string;
  timestamp: string;
}

interface AgentState {
  status: AgentStatusType;
  message: string;
}

interface AgentContextType {
  marketing: AgentState;
  sales: AgentState;
  admin: AgentState;
  compliance: AgentState;
  taskHistory: TaskLog[];
  triggerMarketing: (propertyName: string, rawDesc: string) => Promise<string>;
  triggerSales: (clientName: string, propertyName: string, propertyPrice?: number) => Promise<number>;
  triggerAdmin: (totalProperties: number, totalLeads: number) => Promise<string>;
  triggerCompliance: (propertyName: string) => Promise<boolean>;
}

const AgentContext = createContext<AgentContextType | undefined>(undefined);

/**
 * Penyedia Antrean Tugas Tim AI.
 * Mengelola status background jobs dan mencatat riwayat otomasi (Autonomous Proof of Work).
 */
export const AgentProvider = ({ children }: { children: ReactNode }) => {
  const [marketing, setMarketing] = useState<AgentState>({ status: 'idle', message: 'Siap mengoptimalkan SEO.' });
  const [sales, setSales] = useState<AgentState>({ status: 'idle', message: 'Siap menilai leads (Lead Scoring).' });
  const [admin, setAdmin] = useState<AgentState>({ status: 'idle', message: 'Siap menyusun laporan ringkas.' });
  const [compliance, setCompliance] = useState<AgentState>({ status: 'idle', message: 'Siap memverifikasi data.' });
  const [taskHistory, setTaskHistory] = useState<TaskLog[]>([]);

  const addLog = (agent: string, action: string) => {
    const newLog: TaskLog = {
      id: Math.random().toString(36).substr(2, 9),
      agent,
      action,
      timestamp: new Date().toISOString()
    };
    setTaskHistory(prev => [newLog, ...prev].slice(0, 20));
  };

  const triggerMarketing = async (propertyName: string, rawDesc: string) => {
    setMarketing({ status: 'thinking', message: `Sedang menyusun strategi SEO untuk ${propertyName}...` });
    try {
      const optimized = await runMarketingAgent(propertyName, rawDesc);
      setMarketing({ status: 'success', message: 'Optimasi SEO Selesai.' });
      addLog('Marketing Agent', `Optimasi SEO nasional untuk ${propertyName}`);
      setTimeout(() => setMarketing(prev => ({ ...prev, status: 'idle' })), 5000);
      return optimized;
    } catch (err) {
      setMarketing({ status: 'error', message: 'Gagal mengoptimalkan SEO.' });
      return rawDesc;
    }
  };

  const triggerSales = async (clientName: string, propertyName: string, propertyPrice?: number) => {
    setSales({ status: 'thinking', message: `Menganalisis prospek ${clientName}...` });
    try {
      const score = await runSalesAgent(clientName, propertyName, propertyPrice);
      setSales({ status: 'success', message: `Lead Scoring selesai: ${score}/10.` });
      addLog('Sales Agent', `Lead Scoring untuk ${clientName} (${propertyName})`);
      setTimeout(() => setSales(prev => ({ ...prev, status: 'idle' })), 5000);
      return score;
    } catch (err) {
      setSales({ status: 'error', message: 'Gagal melakukan Lead Scoring.' });
      return 5;
    }
  };

  const triggerAdmin = async (totalProperties: number, totalLeads: number) => {
    setAdmin({ status: 'thinking', message: 'Menyusun laporan eksekutif...' });
    try {
      const report = await runAdminAgent(totalProperties, totalLeads);
      setAdmin({ status: 'success', message: 'Laporan siap diunduh.' });
      addLog('Admin Agent', 'Kompilasi Laporan Eksekutif Nasional');
      setTimeout(() => setAdmin(prev => ({ ...prev, status: 'idle' })), 5000);
      return report;
    } catch (err) {
      setAdmin({ status: 'error', message: 'Gagal menyusun laporan.' });
      return '';
    }
  };

  const triggerCompliance = async (propertyName: string) => {
    setCompliance({ status: 'thinking', message: `Memverifikasi data unit ${propertyName}...` });
    try {
      const isOk = await runComplianceAgent(propertyName);
      setCompliance({ status: 'success', message: 'Verifikasi selesai.' });
      addLog('Compliance Agent', `Verifikasi data unit ${propertyName}`);
      setTimeout(() => setCompliance(prev => ({ ...prev, status: 'idle' })), 5000);
      return isOk;
    } catch (err) {
      setCompliance({ status: 'error', message: 'Gagal memverifikasi data.' });
      return false;
    }
  };

  return (
    <AgentContext.Provider value={{ 
      marketing, sales, admin, compliance, taskHistory,
      triggerMarketing, triggerSales, triggerAdmin, triggerCompliance 
    }}>
      {children}
    </AgentContext.Provider>
  );
};

export const useAgents = () => {
  const context = useContext(AgentContext);
  if (!context) throw new Error('useAgents must be used within AgentProvider');
  return context;
};
