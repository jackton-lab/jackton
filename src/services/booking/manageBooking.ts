import { supabase } from '@/services/supabase/client';
import type { PropertyBooking, PaymentStatus, BookingStatus } from '@/types/booking.types';

/**
 * Membuat reservasi unit properti baru dengan log transaksi awal.
 */
export const createBooking = async (booking: Omit<PropertyBooking, 'id' | 'created_at' | 'status' | 'payment_status' | 'history'>) => {
  const initialHistory = [{
    timestamp: new Date().toISOString(),
    status: 'pending' as BookingStatus,
    payment_status: 'pending' as PaymentStatus,
    note: 'Initial booking created'
  }];

  const { data, error } = await supabase
    .from('bookings')
    .insert([{ 
      ...booking, 
      status: 'pending', 
      payment_status: 'pending',
      history: initialHistory 
    }])
    .select()
    .single();

  if (error) throw error;
  return data as PropertyBooking;
};

/**
 * Memperbarui status pembayaran dan mencatat histori transaksi.
 */
export const updateBookingPayment = async (bookingId: string, updates: { 
  snap_token?: string; 
  payment_status?: PaymentStatus;
  transaction_id?: string;
  note?: string;
}) => {
  const { data: current } = await supabase.from('bookings').select('history, status').eq('id', bookingId).single();
  
  const nextStatus: BookingStatus = updates.payment_status === 'success' ? 'confirmed' : (current?.status || 'pending');
  
  const newHistoryEntry = {
    timestamp: new Date().toISOString(),
    status: nextStatus,
    payment_status: updates.payment_status || 'pending',
    note: updates.note || `Payment update: ${updates.payment_status}`
  };

  const updatedHistory = [...(current?.history || []), newHistoryEntry];

  const { data, error } = await supabase
    .from('bookings')
    .update({
      ...updates,
      status: nextStatus,
      history: updatedHistory
    })
    .eq('id', bookingId)
    .select()
    .single();

  if (error) throw error;
  return data as PropertyBooking;
};

/**
 * Membersihkan reservasi yang kadaluarsa (lebih dari 2 jam tanpa pembayaran).
 */
export const cleanupExpiredBookings = async () => {
  const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();

  // Ambil booking yang masih pending dan sudah lewat 2 jam
  const { data: expiredList } = await supabase
    .from('bookings')
    .select('id, history')
    .eq('payment_status', 'pending')
    .lt('created_at', twoHoursAgo);

  if (!expiredList || expiredList.length === 0) return;

  for (const booking of expiredList) {
    const newHistory = [...(booking.history || []), {
      timestamp: new Date().toISOString(),
      status: 'cancelled',
      payment_status: 'expired',
      note: 'Auto-expired: Payment timeout (2h)'
    }];

    await supabase
      .from('bookings')
      .update({
        status: 'cancelled',
        payment_status: 'expired',
        history: newHistory
      })
      .eq('id', booking.id);
  }
};

/**
 * Mengambil semua data reservasi untuk unit properti milik developer tertentu.
 */
export const getDeveloperBookings = async (developerId: string) => {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .eq('developer_id', developerId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as PropertyBooking[];
};
