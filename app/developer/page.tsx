import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createClient as rawSupabase } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const MENU = [
  { href: "/developer/posts",       icon: "📸", label: "Postingan Feed",   desc: "Upload foto & konten properti" },
  { href: "/developer/listings",    icon: "🏗",  label: "Inventori",        desc: "Kelola listing properti" },
  { href: "/developer/leads",       icon: "📊",  label: "Lead & Pipeline",  desc: "Kelola prospek pembeli" },
  { href: "/developer/analytics",   icon: "📈",  label: "Analitik",         desc: "Performa posting & leads" },
  { href: "/developer/account",     icon: "👤",  label: "Profil Brand",     desc: "Nama perusahaan & legal" },
  { href: "/developer/verification",icon: "✅",  label: "Verifikasi",       desc: "Status kepatuhan" },
];

export default async function DeveloperHomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/developer");

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  const canPublish = profile?.kind === "developer" || profile?.kind === "owner";

  // Stats
  const { count: liveCount } = await supabase.from("listings")
    .select("*", { count: "exact", head: true }).eq("publisher_id", user.id).eq("status", "live");
  const { count: totalListings } = await supabase.from("listings")
    .select("*", { count: "exact", head: true }).eq("publisher_id", user.id);
  const { data: myListings } = await supabase.from("listings").select("id").eq("publisher_id", user.id);
  const ids = myListings?.map((l) => l.id) ?? [];

  let leadCount = 0, newLeadCount = 0;
  if (ids.length > 0) {
    const { count: tc } = await supabase.from("leads")
      .select("*", { count: "exact", head: true }).in("listing_id", ids);
    const { count: nc } = await supabase.from("leads")
      .select("*", { count: "exact", head: true }).in("listing_id", ids).eq("stage", "new");
    leadCount = tc ?? 0;
    newLeadCount = nc ?? 0;
  }

  const raw = rawSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { count: postCount } = await raw.from("posts")
    .select("*", { count: "exact", head: true }).eq("publisher_id", user.id);

  return (
    <main className="space-y-8">
      {/* Greeting */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-white">Dashboard</h1>
          <p className="mt-1 text-sm text-[#555]">
            {profile?.legal_name ?? user.email}
            {profile?.kind && (
              <span className={`ml-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                canPublish
                  ? "text-green-400 border-green-900 bg-green-950/30"
                  : "text-yellow-400 border-yellow-900 bg-yellow-950/30"
              }`}>{profile.kind}</span>
            )}
          </p>
        </div>
        <Link href="/feed"
          className="rounded-lg border border-[#222] px-3 py-2 text-xs text-[#666] hover:text-white hover:border-[#444] transition-colors">
          Lihat feed →
        </Link>
      </div>

      {/* Onboarding warning */}
      {!canPublish && (
        <div className="rounded-xl border border-yellow-900 bg-yellow-950/20 p-4">
          <p className="text-sm font-semibold text-yellow-400">Akun belum aktif sebagai developer</p>
          <p className="mt-1 text-xs text-yellow-700">
            Ubah jenis akun ke <code className="bg-yellow-950/50 px-1 rounded">developer</code> atau{" "}
            <code className="bg-yellow-950/50 px-1 rounded">owner</code> untuk bisa posting dan mengelola listing.
          </p>
          <Link href="/developer/account"
            className="mt-3 inline-block text-xs font-semibold text-yellow-400 underline-offset-2 hover:underline">
            Perbarui profil →
          </Link>
        </div>
      )}

      {/* KPI */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Listing Live",   value: liveCount ?? 0,    sub: `dari ${totalListings ?? 0} total` },
          { label: "Total Lead",     value: leadCount,          sub: newLeadCount > 0 ? `${newLeadCount} baru` : "semua stage" },
          { label: "Postingan",      value: postCount ?? 0,     sub: "di feed" },
          { label: "Status",         value: profile?.verification_status === "verified" ? "✓" : "—", sub: profile?.verification_status ?? "pending" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-4">
            <p className="text-xs text-[#555] uppercase tracking-wider mb-1">{s.label}</p>
            <p className="text-2xl font-black text-white">{s.value}</p>
            <p className="text-[11px] text-[#444] mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick nav */}
      <div>
        <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest mb-4">Menu</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {MENU.map((item) => (
            <Link key={item.href} href={item.href}
              className="flex items-center gap-3 rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-4 hover:border-[#333] transition-colors group">
              <span className="text-xl">{item.icon}</span>
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-[#ddd] transition-colors">{item.label}</p>
                <p className="text-xs text-[#444]">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
