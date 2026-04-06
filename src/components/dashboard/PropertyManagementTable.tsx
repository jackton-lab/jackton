'use client';

import React, { useState, useMemo } from 'react';
import { Edit2, Trash2, ExternalLink, ChevronLeft, ChevronRight, Search, Filter, History } from 'lucide-react';
import { formatCurrency } from '@/utils/formatCurrency';
import Link from 'next/link';
import type { PropertyPost } from '@/types/property.types';

interface PropertyManagementTableProps {
  properties: PropertyPost[];
  onDelete: (id: string) => void;
  onEdit: (property: PropertyPost) => void;
  isLoading: boolean;
}

/**
 * Tabel Manajemen Properti untuk Developer.
 * Memberikan kontrol penuh atas listing properti dengan fitur pagination, filtering, dan Edit Mode.
 */
export const PropertyManagementTable = ({ properties, onDelete, onEdit, isLoading }: PropertyManagementTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const itemsPerPage = 10;

  // Filtering Logic
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch = p.nama_proyek.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.lokasi.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [properties, searchQuery, statusFilter]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProperties = filteredProperties.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-4">
      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white dark:bg-zinc-950 p-4 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input 
            type="text"
            placeholder="Cari proyek..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-zinc-100 bg-zinc-50 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-800"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-zinc-400" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-sm font-bold text-zinc-600 bg-transparent outline-none cursor-pointer dark:text-zinc-400"
          >
            <option value="All">Semua Status</option>
            <option value="available">Available</option>
            <option value="draft">Draft</option>
            <option value="sold_out">Sold Out</option>
            <option value="coming_soon">Coming Soon</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-400">Proyek</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-400">Harga</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-400">Lokasi</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-400">Status</th>
                <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-widest text-zinc-400">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
              {paginatedProperties.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-sm text-zinc-500 italic">
                    {properties.length === 0 ? 'Belum ada properti yang dipublikasikan.' : 'Tidak ada hasil yang cocok dengan filter.'}
                  </td>
                </tr>
              ) : (
                paginatedProperties.map((property) => (
                  <tr key={property.id} className="group hover:bg-zinc-50 dark:hover:bg-zinc-900/30 transition-colors">
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={property.foto_url[0]} className="h-10 w-10 rounded-lg object-cover" alt="" />
                        <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{property.nama_proyek}</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-blue-600 dark:text-blue-400">
                      {formatCurrency(property.harga, true)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-zinc-500 dark:text-zinc-400">
                      {property.lokasi}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-tighter ${
                        property.status === 'available' ? 'bg-green-50 text-green-600' : 
                        property.status === 'draft' ? 'bg-zinc-100 text-zinc-500' :
                        property.status === 'coming_soon' ? 'bg-blue-50 text-blue-600' : 'bg-zinc-50 text-zinc-400'
                      }`}>
                        {property.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => alert(`History Log for ${property.nama_proyek}:\n${property.version_history?.map(h => `- [${h.timestamp.slice(0,10)}] ${h.action} by ${h.changed_by}`).join('\n')}`)}
                          className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 transition-all dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                          title="View History"
                        >
                          <History className="h-4 w-4" />
                        </button>
                        <Link 
                          href={`/feed/${property.id}`}
                          className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 transition-all dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                        <button 
                          onClick={() => onEdit(property)}
                          className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 transition-all dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => onDelete(property.id)}
                          disabled={isLoading}
                          className="rounded-xl p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600 transition-all disabled:opacity-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/50">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              Showing Page {currentPage} of {totalPages}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-500 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded-xl border border-zinc-200 bg-white p-2 text-zinc-500 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
