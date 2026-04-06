'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { supabase } from '@/services/supabase/client';
import { AlertCircle, CheckCircle2, Loader2, UserPlus } from 'lucide-react';
import type { DeveloperLead, FollowUpStatus } from '@/types/database.types';

interface LeadFormInputs {
  nama_klien: string;
  nomor_wa: string;
  ketertarikan_proyek: string;
  status_follow_up: FollowUpStatus;
}

interface AddLeadFormProps {
  onSuccess: () => void;
}

/**
 * Formulir Tambah Lead Baru (CRM Core).
 * Dilengkapi dengan Deteksi Duplikasi Otomatis (Duplicate Detection).
 */
export const AddLeadForm = ({ onSuccess }: AddLeadFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<LeadFormInputs>({
    defaultValues: {
      status_follow_up: 'new'
    }
  });

  const onSubmit = async (data: LeadFormInputs) => {
    setIsLoading(true);
    setMessage(null);
    setDuplicateWarning(null);

    try {
      // 1. Duplicate Check Logic
      const { data: existingLeads } = await supabase
        .from('developer_leads')
        .select('id, nama_klien')
        .eq('nomor_wa', data.nomor_wa);

      if (existingLeads && existingLeads.length > 0) {
        setDuplicateWarning(`Nomor WA ini sudah terdaftar atas nama: ${existingLeads[0].nama_klien}.`);
        setIsLoading(false);
        return;
      }

      // 2. Insert if no duplicate
      const { error } = await supabase
        .from('developer_leads')
        .insert([
          {
            nama_klien: data.nama_klien,
            nomor_wa: data.nomor_wa,
            ketertarikan_proyek: data.ketertarikan_proyek,
            status_follow_up: data.status_follow_up,
            source: 'Manual'
          },
        ]);

      if (error) throw error;

      setMessage({ type: 'success', text: 'Data lead berhasil disimpan.' });
      reset();
      onSuccess();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gangguan sistem database.';
      setMessage({ type: 'error', text: msg });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-zinc-900 p-2 text-white dark:bg-zinc-100 dark:text-zinc-900">
          <UserPlus className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">Input Prospek Baru</h3>
      </div>
      
      {message && (
        <div className={`mb-6 rounded-2xl p-4 text-sm font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-1 ${
          message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
        }`}>
          {message.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          {message.text}
        </div>
      )}

      {duplicateWarning && (
        <div className="mb-6 rounded-2xl bg-amber-50 p-4 border border-amber-100 animate-in shake-in duration-500">
           <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                 <p className="text-sm font-bold text-amber-900">Peringatan Duplikasi</p>
                 <p className="text-xs text-amber-700 mt-1 leading-relaxed">{duplicateWarning}</p>
                 <button 
                   onClick={() => setDuplicateWarning(null)}
                   className="mt-3 text-[10px] font-black uppercase tracking-widest text-amber-900 hover:underline"
                 >
                   Tetap Simpan (Abaikan)
                 </button>
              </div>
           </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Nama Klien</label>
            <input
              {...register('nama_klien', { required: 'Nama wajib diisi' })}
              disabled={isLoading}
              className="mt-1 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              placeholder="Contoh: Budi Santoso"
            />
          </div>

          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Nomor WhatsApp</label>
            <input
              {...register('nomor_wa', { required: 'Nomor WA wajib' })}
              disabled={isLoading}
              className="mt-1 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              placeholder="628123456789"
            />
          </div>

          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Unit Proyek</label>
            <input
              {...register('ketertarikan_proyek')}
              disabled={isLoading}
              className="mt-1 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              placeholder="Unit yang diminati"
            />
          </div>

          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Status Follow Up</label>
            <select
              {...register('status_follow_up')}
              disabled={isLoading}
              className="mt-1 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900"
            >
              <option value="new">New Lead</option>
              <option value="contacted">Contacted</option>
              <option value="negotiation">Negotiation</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-2xl bg-zinc-900 py-4 text-sm font-black text-white shadow-xl shadow-zinc-900/20 transition-all hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          {isLoading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : 'Simpan Data Prospek'}
        </button>
      </form>
    </div>
  );
};
