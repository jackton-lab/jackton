import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';

/**
 * Footer Global Jackton.
 * Menampilkan Brand, Quick Links, dan Informasi Agensi.
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <Logo size={28} className="text-zinc-900 dark:text-zinc-50" />
              <span className="text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                Jackton
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              Platform properti organik nasional yang dirancang khusus untuk memfasilitasi 
              transaksi transparan dan efisiensi operasional developer masa kini.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Navigasi</h4>
            <nav className="flex flex-col gap-4 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
              <Link href="/feed" className="hover:text-zinc-900 dark:hover:text-zinc-50">Marketplace</Link>
              <Link href="/compare" className="hover:text-zinc-900 dark:hover:text-zinc-50">Bandingkan Properti</Link>
              <Link href="/dashboard" className="hover:text-zinc-900 dark:hover:text-zinc-50">Developer Portal</Link>
            </nav>
          </div>

          {/* Creative Agency Info */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">Partner</h4>
            <div className="space-y-4">
              <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">Jackton Creative Agency</p>
              <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Solusi digital dan branding properti terpadu untuk percepatan penjualan proyek nasional.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-zinc-100 pt-8 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-medium text-zinc-400">
            © {currentYear} Jackton. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-6 text-xs font-bold text-zinc-400 uppercase tracking-widest">
            <button className="hover:text-zinc-900 dark:hover:text-zinc-50">Privacy</button>
            <button className="hover:text-zinc-900 dark:hover:text-zinc-50">Terms</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
