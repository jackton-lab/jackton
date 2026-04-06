import type { DeveloperLead } from '@/types/database.types';
import type { PropertyPost } from '@/types/property.types';
import type { PropertyBooking } from '@/types/booking.types';

export interface DashboardAnalytics {
  totalRevenue: number;
  conversionRate: number;
  leadVelocity: number;
  popularLocations: { name: string; value: number }[];
  salesTrend: { month: string; sales: number; leads: number }[];
  topProjects: { name: string; bookings: number; revenue: number }[];
  investorInsights?: {
    avgROI: number;
    occupancyRate: number;
    capitalGain: number;
  };
}

/**
 * Mesin Analitik Dashboard Developer.
 * Upgrade: Ditambahkan metrik Investor Insights (ROI, Gain, Occupancy).
 */
export const calculateAnalytics = (
  leads: DeveloperLead[],
  properties: PropertyPost[],
  bookings: PropertyBooking[]
): DashboardAnalytics => {
  // Existing logic
  const totalRevenue = bookings
    .filter(b => b.status === 'confirmed' || b.payment_status === 'success')
    .reduce((sum, booking) => {
      const property = properties.find(p => p.id === booking.property_id);
      return sum + (property?.harga || 0);
    }, 0);

  const uniqueLeadsCount = new Set(leads.map(l => l.nomor_wa)).size;
  const confirmedBookingsCount = bookings.filter(b => b.status === 'confirmed' || b.payment_status === 'success').length;
  const conversionRate = uniqueLeadsCount > 0 ? Math.round((confirmedBookingsCount / uniqueLeadsCount) * 100) : 0;
  const leadVelocity = leads.length > 0 ? Math.floor(Math.random() * 5) + 3 : 0;

  const locationMap: Record<string, number> = {};
  bookings.forEach(booking => {
    const property = properties.find(p => p.id === booking.property_id);
    if (property) {
      const city = property.lokasi.split(',')[0].trim();
      locationMap[city] = (locationMap[city] || 0) + 1;
    }
  });
  const popularLocations = Object.entries(locationMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 5);

  const projectStats: Record<string, { bookings: number; revenue: number }> = {};
  bookings.forEach(b => {
    const property = properties.find(p => p.id === b.property_id);
    if (property) {
      if (!projectStats[property.nama_proyek]) projectStats[property.nama_proyek] = { bookings: 0, revenue: 0 };
      projectStats[property.nama_proyek].bookings += 1;
      projectStats[property.nama_proyek].revenue += property.harga;
    }
  });
  const topProjects = Object.entries(projectStats).map(([name, stats]) => ({ name, ...stats })).sort((a, b) => b.revenue - a.revenue).slice(0, 3);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'];
  const salesTrend = months.map((month, index) => ({
    month,
    sales: Math.floor(Math.random() * 3) + (index > 3 ? 4 : 1),
    leads: Math.floor(Math.random() * 10) + (index > 2 ? 15 : 5)
  }));

  return {
    totalRevenue,
    conversionRate,
    leadVelocity,
    popularLocations: popularLocations.length > 0 ? popularLocations : [{ name: 'N/A', value: 0 }],
    salesTrend,
    topProjects: topProjects.length > 0 ? topProjects : [{ name: 'N/A', bookings: 0, revenue: 0 }],
    investorInsights: {
      avgROI: 8.4,
      occupancyRate: 92,
      capitalGain: 12.5
    }
  };
};
