import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ListingCreateForm } from "./listing-create-form";
import { ListingRowActions } from "./listing-row-actions";

export const dynamic = "force-dynamic";

const STATUS_STYLE: Record<string, string> = {
  live: "text-green-400 bg-green-950/30 border-green-900",
  draft: "text-zinc-500 bg-zinc-900/30 border-zinc-800",
  in_review: "text-yellow-400 bg-yellow-950/30 border-yellow-900",
  paused: "text-orange-400 bg-orange-950/30 border-orange-900",
  archived: "text-zinc-700 bg-zinc-900/20 border-zinc-900",
};

export default async function DeveloperListingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/developer/listings");

  const { data: rows, error } = await supabase
    .from("listings")
    .select("id, title, normalized_address, status, updated_at")
    .eq("publisher_id", user.id)
    .order("updated_at", { ascending: false });

  return (
    <main className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold text-white">Inventori & Listing</h1>
        <p className="mt-1 text-sm text-[#555]">
          Satu alamat hanya boleh satu listing berstatus <span className="text-green-400">live</span> di platform.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest mb-4">Buat Listing Baru</h2>
          <ListingCreateForm />
        </div>
        <div>
          <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest mb-4">
            Listing Saya ({rows?.length ?? 0})
          </h2>
          {error && <p className="text-sm text-red-400">{error.message}</p>}
          {!rows?.length && !error && (
            <div className="rounded-xl border border-dashed border-[#222] p-10 text-center">
              <p className="text-sm text-[#444]">Belum ada listing. Buat di sebelah kiri.</p>
            </div>
          )}
          <ul className="space-y-3">
            {rows?.map((row) => (
              <li key={row.id} className="rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <Link href={`/project/${row.id}`}
                      className="font-semibold text-white hover:text-[#aaa] transition-colors text-sm">
                      {row.title}
                    </Link>
                    <p className="mt-1 text-xs text-[#555] truncate">{row.normalized_address}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[row.status] ?? "text-zinc-500"}`}>
                        {row.status}
                      </span>
                      <span className="text-[10px] text-[#333]">
                        {new Date(row.updated_at).toLocaleDateString("id-ID")}
                      </span>
                    </div>
                  </div>
                  <ListingRowActions id={row.id} status={row.status} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
