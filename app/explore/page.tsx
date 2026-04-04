import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { ListingRow } from "@/lib/database.types";

export default async function ExplorePage() {
  let listings: ListingRow[] = [];
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("listings")
      .select("*")
      .eq("status", "live")
      .order("created_at", { ascending: false });
    listings = (data as ListingRow[] | null) ?? [];
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900">Cari properti</h1>
      <p className="mt-2 text-zinc-600">
        Hanya listing berstatus <span className="font-medium">live</span> dari penerbit terverifikasi (alur
        moderasi menyusul).
      </p>

      {!isSupabaseConfigured() ? (
        <div className="mt-8 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center text-sm text-zinc-600">
          Hubungkan Supabase (lihat <code className="rounded bg-zinc-200 px-1">.env.example</code>) untuk
          memuat data nyata.
        </div>
      ) : listings.length === 0 ? (
        <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
          Belum ada properti live. Buat draft di Jackton Developer lalu set status ke live.
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {listings.map((l) => (
            <li key={l.id}>
              <Link
                href={`/project/${l.id}`}
                className="block rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300 hover:shadow"
              >
                <h2 className="font-semibold text-zinc-900">{l.title}</h2>
                <p className="mt-1 text-sm text-zinc-500">{l.normalized_address}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
