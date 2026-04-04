import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { ListingRow } from "@/lib/database.types";
import { ListingForm } from "./listing-form";
import { ListingTable } from "./listing-table";

export default async function DeveloperListingsPage() {
  let rows: ListingRow[] = [];
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("listings")
        .select("*")
        .eq("publisher_id", user.id)
        .order("created_at", { ascending: false });
      rows = (data as ListingRow[] | null) ?? [];
    }
  }

  return (
    <main>
      <h1 className="text-2xl font-semibold text-zinc-900">Inventori & listing</h1>
      <p className="mt-2 max-w-2xl text-zinc-600">
        Alamat ternormalisasi bersifat unik di seluruh platform (anti double listing). Setelah draft,
        ubah status ke <span className="font-medium">live</span> agar muncul di halaman Cari properti.
      </p>
      {isSupabaseConfigured() ? (
        <>
          <ListingForm />
          <ListingTable rows={rows} />
        </>
      ) : (
        <p className="mt-6 text-sm text-zinc-500">Form aktif setelah environment Supabase diset.</p>
      )}
    </main>
  );
}
