'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/services/supabase/client';
import { User } from '@supabase/supabase-js';

export type UserRole = 'admin' | 'developer' | 'user';

/**
 * Hook kustom untuk memantau status autentikasi Supabase secara real-time.
 * Memberikan akses ke data user, status loading, fungsi sign out, dan User Role.
 */
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [onboardingProgress, setOnboardingProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId: string) => {
    try {
      const { data: profile } = await supabase.from('profiles').select('role, brand_name, logo_url').eq('id', userId).single();
      const { count: propertyCount } = await supabase.from('properties').select('*', { count: 'exact', head: true }).eq('info_developer->id', userId);
      
      let progress = 0;
      if (profile) {
        setRole(profile.role as UserRole);
        if (profile.brand_name) progress += 33;
        if (profile.logo_url) progress += 33;
      } else {
        setRole('user');
      }
      if (propertyCount && propertyCount > 0) progress += 34;
      
      setOnboardingProgress(progress);
    } catch (err) {
      setRole('user');
    }
  };

  useEffect(() => {
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user.id);
      }
      setLoading(false);
    };

    getInitialSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user.id);
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setUser(null);
    setRole(null);
    setLoading(false);
  };

  return { user, role, onboardingProgress, loading, signOut };
};
