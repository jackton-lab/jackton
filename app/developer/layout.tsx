import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { redirect } from "next/navigation";

const nav = [
  { href: "/developer", label: "Ringkasan" },
  { href: "/developer/listings", label: "Inventori & listing" },
  { href: "/developer/leads", label: "Lead & pipeline" },
  { href: "/developer/verification", label: "Verifikasi & kepatuhan" },
  { href: "/developer/analytics", label: "Analitik" },
  { href: "/developer/settings", label: "Pengaturan & tim" },
];

export default async function DeveloperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const configured = isSupabaseConfigured();

  if (configured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      redirect("/login?next=/developer");
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-6xl gap-8 px-4 py-8">
      {!configured ? (
        <div className="fixed bottom-4 left-4 right-4 z-50 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 shadow-lg md:left-auto md:right-4 md:max-w-xl">
          <strong className="font-semibold">Supabase belum dikonfigurasi.</strong> Salin{" "}
          <code className="rounded bg-amber-100 px-1">.env.example</code> ke{" "}
          <code className="rounded bg-amber-100 px-1">.env.local</code>, isi URL & anon key, lalu jalankan
          SQL di <code className="rounded bg-amber-100 px-1">supabase/migrations/</code> lewat SQL Editor.
        </div>
      ) : null}
      <aside className="hidden w-52 shrink-0 md:block">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Jackton Developer</p>
        <nav className="mt-4 flex flex-col gap-1 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1.5 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
