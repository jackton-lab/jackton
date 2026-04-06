'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { createBooking, updateBookingPayment } from '@/services/booking/manageBooking';
import { useAuth } from '@/hooks/useAuth';
import { X, Calendar, User, Phone, Loader2, CheckCircle2, CreditCard, ShieldCheck, Lock } from 'lucide-react';

declare global {
  interface Window {
    snap: any;
  }
}

interface BookingFormInputs {
  client_name: string;
  client_wa: string;
  booking_date: string;
}

interface BookingModalProps {
  propertyId: string;
  propertyName: string;
  developerId: string;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Modal Reservasi Unit dengan Integrasi Midtrans.
 * Alur: Form -> Create Booking -> Get Snap Token -> Payment -> Confirmation.
 * Upgrade: Security Badges, Loading States, & Better Validation.
 */
export const BookingModal = ({ propertyId, propertyName, developerId, isOpen, onClose }: BookingModalProps) => {
  const { user } = useAuth();
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [currentBookingId, setCurrentBookingId] = useState<string | null>(null);

  // Load Midtrans Snap Script
  useEffect(() => {
    const snapScript = "https://app.sandbox.midtrans.com/snap/snap.js"; // Ganti ke prod url nanti
    const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY;
    
    if (!document.getElementById('midtrans-snap')) {
      const script = document.createElement('script');
      script.src = snapScript;
      script.id = 'midtrans-snap';
      script.setAttribute('data-client-key', clientKey || '');
      document.body.appendChild(script);
    }
  }, []);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<BookingFormInputs>();

  const onSubmit = async (data: BookingFormInputs) => {
    setIsLoading(true);
    try {
      // 1. Create Booking in Database
      const amount = 1000000; // Booking Fee Flat Rp 1.000.000
      const booking = await createBooking({
        property_id: propertyId,
        property_name: propertyName,
        developer_id: developerId,
        user_id: user?.id,
        client_name: data.client_name,
        client_wa: data.client_wa,
        booking_date: data.booking_date,
        amount: amount
      });

      setCurrentBookingId(booking.id);

      // 2. Get Snap Token from our API
      const res = await fetch('/api/payment/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: booking.id,
          gross_amount: amount,
          customer_details: {
            first_name: data.client_name,
            phone: data.client_wa,
            email: user?.email || 'guest@example.com'
          },
          item_details: [{
            id: propertyId,
            price: amount,
            quantity: 1,
            name: `Tanda Jadi: ${propertyName}`
          }]
        })
      });

      if (!res.ok) throw new Error('Gagal memuat sistem pembayaran.');
      const { token } = await res.json();

      if (!window.snap) throw new Error('Sistem pembayaran belum siap. Mohon muat ulang.');

      // 3. Open Midtrans Snap Modal
      window.snap.pay(token, {
        onSuccess: async (result: any) => {
          await updateBookingPayment(booking.id, { 
            payment_status: 'success',
            transaction_id: result.transaction_id,
            note: 'Payment successful via Midtrans'
          });
          setStep('success');
        },
        onPending: async () => {
          await updateBookingPayment(booking.id, { 
            snap_token: token,
            note: 'Payment pending user action' 
          });
          onClose();
          alert('Pembayaran tertunda. Selesaikan pembayaran Anda segera.');
        },
        onError: async () => {
          await updateBookingPayment(booking.id, { 
            payment_status: 'failed',
            note: 'Payment failed via Midtrans' 
          });
          alert('Pembayaran gagal. Silakan coba lagi.');
          setIsLoading(false);
        },
        onClose: () => {
          setIsLoading(false);
        }
      });

    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Terjadi gangguan sistem. Mohon coba beberapa saat lagi.');
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xl" onClick={!isLoading ? onClose : undefined} />
      
      <div className="relative w-full max-w-[420px] overflow-hidden rounded-[2.5rem] border border-zinc-200 bg-white p-8 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 animate-in zoom-in-95 duration-500">
        {step === 'success' ? (
          <div className="py-12 text-center animate-in zoom-in-95 duration-500">
            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl shadow-green-500/30">
              <CheckCircle2 className="h-12 w-12" />
            </div>
            <h3 className="text-3xl font-black text-zinc-900 dark:text-zinc-50 leading-tight tracking-tighter">Pembayaran Berhasil!</h3>
            <p className="mt-4 text-zinc-500 font-medium leading-relaxed">Unit Anda telah resmi terkunci. Developer akan segera menghubungi Anda untuk langkah selanjutnya.</p>
            <button 
              onClick={() => { onClose(); setStep('form'); }}
              className="mt-10 w-full rounded-2xl bg-zinc-900 py-4 text-sm font-black text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 shadow-xl"
            >
              Tutup & Lanjutkan
            </button>
          </div>
        ) : (
          <>
            <div className="mb-8 flex items-start justify-between">
              <div className="pr-4">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">
                   <Lock className="h-3 w-3" /> Secure Checkout
                </div>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 leading-tight tracking-tighter">Reservasi Unit</h3>
                <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mt-1">{propertyName}</p>
              </div>
              <button onClick={onClose} disabled={isLoading} className="rounded-full bg-zinc-100 p-2.5 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-900 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mb-8 relative overflow-hidden rounded-[2rem] bg-blue-50 p-6 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/50">
               <div className="absolute -right-4 -bottom-4 opacity-10">
                 <ShieldCheck className="h-32 w-32 text-blue-600" />
               </div>
               <div className="relative z-10 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                     <CreditCard className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-blue-600/60 uppercase tracking-widest mb-1">Booking Fee (Tanda Jadi)</p>
                    <p className="text-2xl font-black text-blue-600 tracking-tighter">Rp 1.000.000</p>
                  </div>
               </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                    <User className="h-3 w-3" /> Nama Lengkap Sesuai KTP
                  </label>
                  <input
                    {...register('client_name', { required: 'Nama wajib diisi' })}
                    disabled={isLoading}
                    className="mt-1.5 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm font-bold focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                    placeholder="Contoh: Budi Santoso"
                  />
                  {errors.client_name && <span className="text-[10px] font-bold text-red-500">{errors.client_name.message}</span>}
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                    <Phone className="h-3 w-3" /> Nomor WhatsApp Aktif
                  </label>
                  <input
                    {...register('client_wa', { required: 'Nomor WA wajib diisi' })}
                    disabled={isLoading}
                    className="mt-1.5 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm font-bold focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                    placeholder="Contoh: 628123456789"
                  />
                  {errors.client_wa && <span className="text-[10px] font-bold text-red-500">{errors.client_wa.message}</span>}
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                    <Calendar className="h-3 w-3" /> Rencana Kunjungan Unit
                  </label>
                  <input
                    type="date"
                    {...register('booking_date', { required: 'Tanggal wajib diisi' })}
                    disabled={isLoading}
                    className="mt-1.5 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm font-bold focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                  {errors.booking_date && <span className="text-[10px] font-bold text-red-500">{errors.booking_date.message}</span>}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-[1.5rem] bg-zinc-900 py-4 text-sm font-black text-white transition-all hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 shadow-2xl shadow-zinc-900/20"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Lanjut ke Pembayaran Resmi'}
              </button>
            </form>
            
            <p className="mt-8 text-center text-[10px] text-zinc-400 font-medium leading-relaxed">
              Pembayaran aman didukung oleh sistem perbankan nasional. Tanda jadi menjamin unit Anda terkunci sementara hingga verifikasi dokumen dan KPR.
            </p>
          </>
        )}
      </div>
    </div>
  );
};
