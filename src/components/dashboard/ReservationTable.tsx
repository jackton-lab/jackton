'use client';

import React, { useState } from 'react';
import { Phone, Calendar, Clock, CheckCircle2, XCircle, ChevronLeft, ChevronRight, History, Receipt } from 'lucide-react';
import type { PropertyBooking } from '@/types/booking.types';
import { formatCurrency } from '@/utils/formatCurrency';

interface ReservationTableProps {
  bookings: PropertyBooking[];
  isLoading: boolean;
}

/**
 * Tabel Reservasi Unit untuk Developer (Advanced View).
 * Menampilkan daftar calon pembeli dengan Audit Trail transaksi terintegrasi.
 */
export const ReservationTable = ({ bookings, isLoading }: ReservationTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(bookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBookings = bookings.slice(startIndex, startIndex + itemsPerPage);

  const showHistory = (booking: PropertyBooking) => {
    const historyLog = booking.history?.map(h => 
      `- [${new Date(h.timestamp).toLocaleString('id-ID')}] ${h.status.toUpperCase()}: ${h.note}`
    ).join('\n') || 'Belum ada log histori.';
    
    alert(`Audit Trail untuk Reservasi ${booking.id.slice(0,8)}:\n----------------------------------\n${historyLog}`);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800">
          <thead className="bg-zinc-50 dark:bg-zinc-900/50">
            <tr>
              <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-400">Klien</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-400">Unit Proyek</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-400">Booking Fee</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-zinc-400">Status</th>
              <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-widest text-zinc-400">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-20 text-center text-sm text-zinc-500 italic">
                  Belum ada reservasi unit yang masuk.
                </td>
              </tr>
            ) : (
              paginatedBookings.map((booking) => (
                <tr key={booking.id} className="group hover:bg-zinc-50 dark:hover:bg-zinc-900/30 transition-colors">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{booking.client_name}</span>
                      <div className="flex items-center gap-2 mt-1">
                         <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-tighter">ID: {booking.id.slice(0, 8)}</span>
                         <span className="h-1 w-1 rounded-full bg-zinc-300" />
                         <span className="text-[10px] text-zinc-400 font-bold uppercase">{new Date(booking.booking_date).toLocaleDateString('id-ID')}</span>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {booking.property_name}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex flex-col">
                       <span className="text-sm font-black text-zinc-900 dark:text-zinc-50">{formatCurrency(booking.amount)}</span>
                       <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${booking.payment_status === 'success' ? 'text-green-500' : 'text-amber-500'}`}>
                         {booking.payment_status}
                       </span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-tighter ${
                      booking.status === 'confirmed' ? 'bg-green-50 text-green-600' : 
                      booking.status === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {booking.status === 'confirmed' ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {booking.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => showHistory(booking)}
                        className="rounded-xl p-2.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900 transition-all dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                        title="View Audit Trail"
                      >
                        <History className="h-4 w-4" />
                      </button>
                      <a 
                        href={`https://wa.me/${booking.client_wa}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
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
  );
};
