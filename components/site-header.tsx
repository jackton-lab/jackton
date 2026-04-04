import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default async function SiteHeader() {
  let userEmail: string | null = null;
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userEmail = user?.email ?? null;
  }

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-zinc-900">
          Jackton
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-4 text-sm font-medium text-zinc-600 md:gap-6">
          <Link href="/explore" className="hover:text-zinc-900">
            Cari properti
          </Link>
          <Link href="/developer" className="hover:text-zinc-900">
            Jackton Developer
          </Link>
          {userEmail ? (
            <>
              <span className="hidden max-w-[10rem] truncate text-zinc-500 sm:inline" title={userEmail}>
                {userEmail}
              </span>
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-zinc-800 hover:bg-zinc-50"
                >
                  Keluar
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-zinc-900">
                Masuk
              </Link>
              <Link
                href="/signup"
                className="rounded-md bg-zinc-900 px-3 py-1.5 text-white hover:bg-zinc-800"
              >
                Daftar
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
