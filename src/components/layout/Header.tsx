'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/ui/Logo';
import { useAuth } from '@/hooks/useAuth';
import { LayoutGrid, ArrowRightLeft, Database, LogIn, LogOut, User, Heart, Bell, Moon, Sun } from 'lucide-react';

/**
 * Header Global dengan desain iOS Clean (Glassmorphism).
 * Upgrade: Theme Toggle (Dark/Light Mode) & Enhanced Navigation.
 */
export const Header = () => {
  const pathname = usePathname();
  const { user, role, onboardingProgress, signOut } = useAuth();
  const [notifications] = useState(2);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Initialize theme based on document class
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const navItems = [
    { label: 'Marketplace', href: '/feed', icon: LayoutGrid },
    { label: 'Bandingkan', href: '/compare', icon: ArrowRightLeft },
    { label: 'Tersimpan', href: '/saved', icon: Heart },
    { label: 'Dashboard', href: '/dashboard', icon: Database },
  ];

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-zinc-200 bg-white/70 backdrop-blur-xl dark:border-zinc-800 dark:bg-black/70 transition-colors duration-500">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80 active:scale-95">
          <Logo size={32} className="text-zinc-900 dark:text-zinc-50" />
          <span className="text-lg font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Jackton
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link 
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-all ${
                  isActive 
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-lg' 
                    : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Center */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="rounded-full bg-zinc-100 p-2.5 text-zinc-500 transition-all hover:bg-zinc-200 active:scale-90 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-4">
              {role === 'developer' && onboardingProgress < 100 && (
                <Link href="/dashboard" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 dark:bg-amber-900/20 dark:border-amber-800 animate-pulse transition-all">
                  <div className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                  <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Setup {onboardingProgress}%</span>
                </Link>
              )}

              <button className="relative rounded-full bg-zinc-100 p-2.5 text-zinc-500 transition-all hover:bg-zinc-200 active:scale-90 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800">
                <Bell className="h-5 w-5" />
                {notifications > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[8px] font-black text-white ring-2 ring-white dark:ring-black">{notifications}</span>}
              </button>

              <div className="flex items-center gap-2">
                <Link href="/dashboard" className="hidden items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-black text-white transition-all hover:bg-zinc-800 lg:flex dark:bg-zinc-100 dark:text-zinc-900 shadow-lg">
                  <User className="h-3.5 w-3.5" /> Portal
                </Link>
                <button onClick={signOut} className="rounded-full bg-zinc-100 p-2.5 text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-500 dark:bg-zinc-900 dark:hover:bg-red-900/20"><LogOut className="h-5 w-5" /></button>
              </div>
            </div>
          ) : (
            <Link href="/login" className="flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900">
              <LogIn className="h-4 w-4" /> Masuk
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
