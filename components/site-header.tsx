import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SignOutButton } from "@/components/sign-out-button";

export async function SiteHeader() {
  let email: string | null = null;
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    email = data.user?.email ?? null;
  }

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="shrink-0 text-lg font-semibold tracking-tight text-zinc-900">
          Jackton
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-4 text-sm font-medium text-zinc-600 sm:gap-6">
          <Link href="/explore" className="hover:text-zinc-900">
            Cari properti
          </Link>
          <Link href="/developer" className="hover:text-zinc-900">
            Jackton Developer
          </Link>
          {email ? (
            <span className="flex items-center gap-3">
              <span className="hidden max-w-[140px] truncate text-zinc-500 sm:inline" title={email}>
                {email}
              </span>
              <SignOutButton />
            </span>
          ) : (
            <span className="flex items-center gap-4">
              <Link href="/signup" className="hover:text-zinc-900">
                Daftar
              </Link>
              <Link href="/login" className="hover:text-zinc-900">
                Masuk
              </Link>
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
