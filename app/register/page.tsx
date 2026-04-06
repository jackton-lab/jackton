'use client';

import React, { useState } from 'react';
import { supabase } from '@/services/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { Mail, Lock, ArrowRight, Loader2, ShieldCheck, Zap, Building2, UserPlus } from 'lucide-react';
import Image from 'next/image';

/**
 * Halaman Registrasi Jackton.
 * Menggunakan desain premium split-screen.
 */
export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      }
    });

    if (error) {
      setMessage({ type: 'error', text: error.message });
      setLoading(false);
    } else {
      setMessage({ type: 'success', text: 'Pendaftaran berhasil! Silakan periksa kotak masuk email Anda untuk link konfirmasi.' });
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen bg-white dark:bg-black">
      {/* Kiri: Form Area */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-20 xl:px-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
        
        <div className="mx-auto w-full max-w-sm relative z-10">
          <Link href="/" className="inline-flex items-center gap-3 transition-opacity hover:opacity-80">
            <Logo size={48} className="text-zinc-900 dark:text-zinc-50" />
            <span className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">Jackton</span>
          </Link>
          
          <h2 className="mt-10 text-3xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">Bergabung.</h2>
          <p className="mt-2 text-sm font-medium text-zinc-500">Mulai dominasi pasar properti digital dengan infrastruktur AI terintegrasi.</p>

          <div className="mt-10">
            {message && (
              <div className={`mb-6 rounded-2xl p-4 text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-300 ${
                message.type === 'error' ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'
              }`}>
                {message.type === 'success' ? <ShieldCheck className="h-4 w-4" /> : <Zap className="h-4 w-4" />}
                {message.text}
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                   <Building2 className="h-3 w-3" /> Email Korporat
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@developer.com"
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 pl-12 pr-4 text-sm font-bold focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                   <Lock className="h-3 w-3" /> Kata Sandi Aman
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 Karakter"
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 pl-12 pr-4 text-sm font-bold focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 text-sm font-black text-white transition-all hover:bg-blue-700 active:scale-95 disabled:opacity-50 shadow-xl shadow-blue-600/30"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Registrasi Akun Baru'}
                {!loading && <UserPlus className="h-4 w-4" />}
              </button>
            </form>

            <p className="mt-6 text-center text-[10px] text-zinc-400 font-bold uppercase tracking-widest leading-relaxed">
              Dengan mendaftar, Anda menyetujui Ketentuan Layanan <br /> dan Kebijakan Privasi Jackton.
            </p>
          </div>

          <p className="mt-10 text-center text-sm font-medium text-zinc-500">
            Sudah memiliki akun pengembang?{' '}
            <Link href="/login" className="font-bold text-zinc-900 dark:text-zinc-50 hover:underline">Masuk Portal</Link>
          </p>
        </div>
      </div>

      {/* Kanan: Visual Area */}
      <div className="relative hidden w-1/2 lg:block">
        <div className="absolute inset-0 bg-zinc-900">
           <img
             src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
             alt="Premium Workspace"
             className="h-full w-full object-cover opacity-60"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-black/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-20 text-white">
           <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-blue-500 flex items-center justify-center shadow-xl">
                 <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                 <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-300">Pendaftaran Instan</p>
                 <p className="text-sm font-bold">Tanpa biaya Setup awal.</p>
              </div>
           </div>
           <h3 className="text-4xl font-black tracking-tighter leading-tight mb-4">Skalabilitas Tanpa Batas.</h3>
           <p className="text-lg text-zinc-300 font-medium max-w-md leading-relaxed">
             Dapatkan akses langsung ke sistem AI Concierge, CRM Otomatis, dan 3D Spatial Engine Jackton hari ini.
           </p>
        </div>
      </div>
    </main>
  );
}
