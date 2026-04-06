import type { DeveloperLead } from '@/types/database.types';

export interface MetricAchievement {
  value: number;
  target: number;
  percentage: number;
}

export interface DashboardStats {
  totalLeads: MetricAchievement;
  newLeads: MetricAchievement;
  inNegotiation: MetricAchievement;
  closedDeals: MetricAchievement;
}

/**
 * Mengkalkulasi statistik performa dengan perbandingan target.
 * Memberikan insight pencapaian KPI bagi pengembang.
 */
export const calculateLeadsStats = (leads: DeveloperLead[]): DashboardStats => {
  // Simulasi Target Bulanan (Idealnya diambil dari profil developer)
  const targets = {
    leads: 100,
    new: 50,
    negotiation: 30,
    closed: 10
  };

  const getMetric = (val: number, target: number): MetricAchievement => ({
    value: val,
    target: target,
    percentage: Math.min(100, Math.round((val / target) * 100))
  });

  return {
    totalLeads: getMetric(leads.length, targets.leads),
    newLeads: getMetric(leads.filter(l => l.status_follow_up === 'new').length, targets.new),
    inNegotiation: getMetric(leads.filter(l => l.status_follow_up === 'negotiation').length, targets.negotiation),
    closedDeals: getMetric(leads.filter(l => l.status_follow_up === 'closed').length, targets.closed),
  };
};
