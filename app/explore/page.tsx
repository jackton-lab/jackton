import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function ExplorePage() {
  const supabase = await createClient();
  const { data: listings, error } = await supabase
    .from("listings")
    .select("id, title, normalized_address, status, created_at")
    .eq("status", "live")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-black text-white tracking-tight">Cari Properti</h1>
      <p className="mt-2 text-sm text-[#555]">
        Hanya listing terverifikasi dan berstatus live. Anti double listing.
      </p>

      {error && <p className="mt-6 text-sm text-red-400">{error.message}</p>}

      {!listings?.length && !error && (
        <div className="mt-12 rounded-xl border border-dashed border-[#1a1a1a] p-16 text-center">
          <p className="text-3xl mb-4">🏗</p>
          <p className="text-sm text-[#444]">Belum ada properti live.</p>
          <p className="text-xs text-[#333] mt-1">Developer bisa publish dari Jackton Developer.</p>
        </div>
      )}

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {listings?.map((row) => (
          <li key={row.id}>
            <Link href={`/project/${row.id}`}
              className="block rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-5 hover:border-[#333] transition-colors group">
              <h2 className="font-semibold text-white group-hover:text-[#aaa] transition-colors">{row.title}</h2>
              <p className="mt-1 text-sm text-[#555]">{row.normalized_address}</p>
              <p className="mt-3 text-xs text-[#333]">
                {new Date(row.created_at).toLocaleDateString("id-ID", { day:"numeric", month:"long", year:"numeric" })}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
