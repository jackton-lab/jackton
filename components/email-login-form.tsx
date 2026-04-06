"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";

type Props = { nextPath?: string };

export function EmailLoginForm({ nextPath = "/developer" }: Props) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isSupabaseConfigured()) {
    return <p className="text-sm text-red-400">Supabase belum dikonfigurasi.</p>;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const origin = window.location.origin;
      const next = encodeURIComponent(nextPath.startsWith("/") ? nextPath : `/${nextPath}`);
      const { error: signErr } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: `${origin}/auth/callback?next=${next}` },
      });
      if (signErr) { setError(signErr.message); return; }
      setSent(true);
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-6 text-sm">
        <p className="font-semibold text-white">Cek inbox kamu</p>
        <p className="mt-2 text-[#666]">
          Magic link dikirim ke <span className="text-white">{email}</span>. Klik link untuk masuk langsung.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-xs font-medium text-[#666] mb-1.5">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email"
          value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@perusahaan.com"
          className="w-full rounded-xl border border-[#2a2a2a] bg-[#111] px-4 py-3 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#555] transition-colors" />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      <button type="submit" disabled={loading}
        className="w-full rounded-xl bg-white py-3 text-sm font-bold text-black hover:bg-zinc-100 disabled:opacity-50 transition-colors">
        {loading ? "Mengirim..." : "Kirim magic link →"}
      </button>
      <p className="text-center text-xs text-[#333]">
        Login via email — tidak perlu password
      </p>
    </form>
  );
}
