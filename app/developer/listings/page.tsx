import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SupabaseSetupHint } from "@/components/supabase-setup-hint";
import { ListingCreateForm } from "./listing-create-form";
import { ListingRowActions } from "./listing-row-actions";

export const dynamic = "force-dynamic";

export default async function DeveloperListingsPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main>
        <h1 className="text-2xl font-semibold text-zinc-900">Inventori & listing</h1>
        <div className="mt-6">
          <SupabaseSetupHint />
        </div>
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login?next=/developer/listings");
  }

  const { data: rows, error } = await supabase
    .from("listings")
    .select("id, title, normalized_address, status, updated_at")
    .eq("publisher_id", user.id)
    .order("updated_at", { ascending: false });

  return (
    <main>
      <h1 className="text-2xl font-semibold text-zinc-900">Inventori & listing</h1>
      <p className="mt-2 max-w-2xl text-sm text-zinc-600">
        Satu alamat ternormalisasi hanya boleh satu listing berstatus <strong>live</strong> di platform.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <ListingCreateForm />
        <div>
          <h2 className="text-sm font-semibold text-zinc-900">Listing Anda</h2>
          {error ? (
            <p className="mt-2 text-sm text-red-600">{error.message}</p>
          ) : !rows?.length ? (
            <p className="mt-4 text-sm text-zinc-500">Belum ada listing.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="flex items-start justify-between gap-4 rounded-lg border border-zinc-200 bg-white p-4 text-sm shadow-sm"
                >
                  <div className="min-w-0">
                    <Link href={`/project/${row.id}`} className="font-medium text-zinc-900 hover:underline">
                      {row.title}
                    </Link>
                    <p className="mt-1 truncate text-xs text-zinc-500">{row.normalized_address}</p>
                    <p className="mt-1 text-xs text-zinc-400">Status: {row.status}</p>
                  </div>
                  <ListingRowActions id={row.id} status={row.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
