'use client';

import React, { useState } from 'react';
import { supabase } from '@/services/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { Mail, Lock, ArrowRight, Loader2, Zap, ShieldCheck, BarChart3 } from 'lucide-react';
import Image from 'next/image';

/**
 * Portal Login Jackton.
 * Menggunakan desain premium split-screen.
 */
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage({ type: 'error', text: error.message });
      setLoading(false);
    } else {
      router.push('/dashboard');
    }
  };

  const handleMagicLink = async () => {
    if (!email) {
      setMessage({ type: 'error', text: 'Masukkan email bisnis Anda.' });
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ email });
    
    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Tautan autentikasi telah dikirim ke kotak masuk Anda.' });
    }
    setLoading(false);
  };

  return (
    <main className="flex min-h-screen bg-white dark:bg-black">
      {/* Kiri: Form Area */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm">
          <Link href="/" className="inline-flex items-center gap-3 transition-opacity hover:opacity-80">
            <Logo size={48} className="text-zinc-900 dark:text-zinc-50" />
            <span className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">Jackton</span>
          </Link>
          
          <h2 className="mt-10 text-3xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">Command Center</h2>
          <p className="mt-2 text-sm font-medium text-zinc-500">Akses jaringan properti nasional dan kontrol operasional Anda.</p>

          <div className="mt-10">
            {message && (
              <div className={`mb-6 rounded-2xl p-4 text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-300 ${
                message.type === 'error' ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'
              }`}>
                {message.type === 'success' ? <ShieldCheck className="h-4 w-4" /> : <Zap className="h-4 w-4" />}
                {message.text}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Email Korporat</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="developer@company.com"
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 pl-12 pr-4 text-sm font-bold focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Kata Sandi</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 pl-12 pr-4 text-sm font-bold focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-600" />
                  <label htmlFor="remember-me" className="ml-2 block text-xs font-medium text-zinc-600 dark:text-zinc-400">Ingat Sesi Saya</label>
                </div>
                <div className="text-xs font-bold text-blue-600 hover:text-blue-500">Lupa Sandi?</div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 py-4 text-sm font-black text-white transition-all hover:bg-zinc-800 active:scale-95 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 shadow-2xl shadow-zinc-900/20"
              >
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Masuk Dashboard'}
                {!loading && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>

            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-200 dark:border-zinc-800" /></div>
              <div className="relative flex justify-center text-sm"><span className="bg-white dark:bg-black px-4 text-[10px] font-black uppercase tracking-widest text-zinc-400">Autentikasi Alternatif</span></div>
            </div>

            <button
              onClick={handleMagicLink}
              disabled={loading}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-zinc-200 bg-white py-4 text-sm font-bold text-zinc-600 transition-all hover:bg-zinc-50 hover:border-zinc-300 active:scale-95 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 shadow-sm"
            >
              Kirim Magic Link ke Email
            </button>
          </div>

          <p className="mt-10 text-center text-sm font-medium text-zinc-500">
            Belum menjadi partner Jackton?{' '}
            <Link href="/register" className="font-bold text-blue-600 hover:underline">Registrasi Pengembang</Link>
          </p>
        </div>
      </div>

      {/* Kanan: Visual Area */}
      <div className="relative hidden w-1/2 lg:block">
        <div className="absolute inset-0 bg-zinc-900">
           <img
             src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
             alt="Premium Architecture"
             className="h-full w-full object-cover opacity-60"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-20 text-white">
           <div className="flex gap-8 mb-8">
              <div className="space-y-2">
                 <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Total Transaksi</p>
                 <p className="text-3xl font-black">IDR 2.4T+</p>
              </div>
              <div className="space-y-2">
                 <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Developer Terdaftar</p>
                 <p className="text-3xl font-black">250+</p>
              </div>
           </div>
           <h3 className="text-4xl font-black tracking-tighter leading-tight mb-4">Masa Depan Properti Nasional.</h3>
           <p className="text-lg text-zinc-300 font-medium max-w-md">Tingkatkan efisiensi pemasaran dan jangkau High-Intent Buyers dengan instrumen AI Jackton.</p>
        </div>
      </div>
    </main>
  );
}
