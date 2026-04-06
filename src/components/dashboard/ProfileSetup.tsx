'use client';

import React, { useState } from 'react';
import { supabase } from '@/services/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Loader2, Building2, UploadCloud, Link as LinkIcon, ShieldCheck } from 'lucide-react';

interface ProfileSetupProps {
  onComplete: () => void;
}

/**
 * Komponen Onboarding Pengembang (Corporate Registration).
 * Memaksa pengguna baru melengkapi data sebelum akses penuh ke Jackton.
 */
export const ProfileSetup = ({ onComplete }: ProfileSetupProps) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [brandName, setBrandName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [message, setMessage] = useState<{ type: 'error' | 'success', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          role: 'developer',
          brand_name: brandName,
          logo_url: logoUrl,
          website_url: websiteUrl,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
      
      setMessage({ type: 'success', text: 'Profil korporat tersimpan!' });
      setTimeout(onComplete, 1500); // Allow time for message then trigger refresh/close
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Gagal menyimpan profil.' });
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-xl animate-in fade-in duration-500">
      <div className="w-full max-w-lg rounded-[3rem] bg-white p-10 shadow-2xl dark:bg-zinc-950 dark:border dark:border-zinc-800 animate-in zoom-in-95 duration-700">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-blue-600 text-white shadow-2xl shadow-blue-600/30">
           <Building2 className="h-8 w-8" />
        </div>
        
        <div className="text-center mb-10">
           <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">Satu Langkah Lagi.</h2>
           <p className="mt-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">Lengkapi identitas korporat Anda untuk membuka fitur analitik dan distribusi nasional.</p>
        </div>

        {message && (
           <div className={`mb-8 rounded-2xl p-4 text-center text-xs font-black uppercase tracking-widest ${message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
              {message.text}
           </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
           <div className="space-y-4">
              <div>
                 <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 mb-1.5"><Building2 className="h-3 w-3" /> Brand Developer</label>
                 <input 
                   required value={brandName} onChange={e => setBrandName(e.target.value)}
                   className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 px-4 text-sm font-bold focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                   placeholder="Contoh: Jackton Property Group"
                 />
              </div>
              
              <div>
                 <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 mb-1.5"><UploadCloud className="h-3 w-3" /> Logo URL</label>
                 <input 
                   required value={logoUrl} onChange={e => setLogoUrl(e.target.value)}
                   className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 px-4 text-sm font-bold focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                   placeholder="https://..."
                 />
              </div>

              <div>
                 <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 mb-1.5"><LinkIcon className="h-3 w-3" /> Website Resmi (Opsional)</label>
                 <input 
                   value={websiteUrl} onChange={e => setWebsiteUrl(e.target.value)}
                   className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 py-3.5 px-4 text-sm font-bold focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                   placeholder="https://..."
                 />
              </div>
           </div>

           <button type="submit" disabled={loading} className="group w-full flex items-center justify-center gap-2 rounded-[1.5rem] bg-blue-600 py-4 text-sm font-black text-white shadow-xl shadow-blue-600/30 transition-all hover:bg-blue-700 active:scale-95 disabled:opacity-50 mt-8">
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Selesaikan Registrasi'}
              {!loading && <ShieldCheck className="h-4 w-4" />}
           </button>
        </form>
      </div>
    </div>
  );
};
