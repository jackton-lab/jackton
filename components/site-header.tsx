import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { JacktonLogo } from "@/components/jackton-logo";
import { SignOutButton } from "@/components/sign-out-button";

export async function SiteHeader() {
  let email: string | null = null;
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    email = data.user?.email ?? null;
  }

  return (
    <header className="border-b border-[#222] bg-black sticky top-0 z-50">
      <div className="mx-auto flex h-13 max-w-[470px] items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <JacktonLogo className="h-7 w-7 text-white" />
          <span className="text-base font-black tracking-[-0.04em] text-white">jackton</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/feed" className="text-[#888] hover:text-white transition-colors">Feed</Link>
          <Link href="/explore" className="text-[#888] hover:text-white transition-colors">Cari</Link>
          <Link href="/developer" className="text-[#888] hover:text-white transition-colors">Developer</Link>
          {email ? (
            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-[#555] sm:block truncate max-w-[120px]">{email}</span>
              <SignOutButton />
            </div>
          ) : (
            <Link href="/login"
              className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-zinc-100 transition-colors">
              Masuk
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
