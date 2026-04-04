import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SupabaseSetupHint } from "@/components/supabase-setup-hint";

export const dynamic = "force-dynamic";

export default async function ExplorePage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-semibold text-zinc-900">Cari properti</h1>
        <div className="mt-8">
          <SupabaseSetupHint />
        </div>
      </main>
    );
  }

  const supabase = await createClient();
  const { data: listings, error } = await supabase
    .from("listings")
    .select("id, title, normalized_address, status, created_at")
    .eq("status", "live")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900">Cari properti</h1>
      <p className="mt-2 text-zinc-600">
        Listing dengan status <code className="rounded bg-zinc-100 px-1 text-sm">live</code> tampil di
        sini. Anti double listing: hanya satu listing live per alamat ternormalisasi.
      </p>

      {error ? (
        <p className="mt-6 text-sm text-red-600">{error.message}</p>
      ) : !listings?.length ? (
        <div className="mt-8 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-12 text-center text-sm text-zinc-500">
          Belum ada properti live. Buat dari Jackton Developer (setelah akun berjenis developer/owner).
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {listings.map((row) => (
            <li key={row.id}>
              <Link
                href={`/project/${row.id}`}
                className="block rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300"
              >
                <h2 className="font-semibold text-zinc-900">{row.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{row.normalized_address}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
