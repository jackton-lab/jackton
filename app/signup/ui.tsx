"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [kind, setKind] = useState<"developer" | "owner">("developer");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/developer`,
          data: { full_name: fullName, kind },
        },
      });
      if (error) {
        setMessage(error.message);
        setLoading(false);
        return;
      }
      setMessage("Cek email untuk konfirmasi (jika Supabase mewajibkan verifikasi), atau langsung masuk.");
      router.push("/login");
      router.refresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <label className="block text-sm font-medium text-zinc-700">
        Nama lengkap
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </label>
      <fieldset className="text-sm font-medium text-zinc-700">
        <legend className="sr-only">Tipe penerbit</legend>
        <span className="block">Saya adalah</span>
        <div className="mt-2 flex gap-4">
          <label className="flex items-center gap-2 font-normal">
            <input
              type="radio"
              name="kind"
              checked={kind === "developer"}
              onChange={() => setKind("developer")}
            />
            Developer
          </label>
          <label className="flex items-center gap-2 font-normal">
            <input type="radio" name="kind" checked={kind === "owner"} onChange={() => setKind("owner")} />
            Owner
          </label>
        </div>
      </fieldset>
      <label className="block text-sm font-medium text-zinc-700">
        Email
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </label>
      <label className="block text-sm font-medium text-zinc-700">
        Password
        <input
          type="password"
          required
          autoComplete="new-password"
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </label>
      {message ? <p className="text-sm text-zinc-600">{message}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
      >
        {loading ? "Memproses…" : "Buat akun"}
      </button>
    </form>
  );
}
