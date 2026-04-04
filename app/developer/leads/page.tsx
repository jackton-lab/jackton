import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SupabaseSetupHint } from "@/components/supabase-setup-hint";

export const dynamic = "force-dynamic";

export default async function DeveloperLeadsPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main>
        <h1 className="text-2xl font-semibold text-zinc-900">Lead & pipeline</h1>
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
    redirect("/login?next=/developer/leads");
  }

  const { data: myListings } = await supabase.from("listings").select("id, title").eq("publisher_id", user.id);
  const ids = myListings?.map((l) => l.id) ?? [];

  let leads: {
    id: string;
    contact_email: string | null;
    stage: string;
    created_at: string;
    listing_id: string;
  }[] = [];
  let error: { message: string } | null = null;

  if (ids.length > 0) {
    const res = await supabase
      .from("leads")
      .select("id, contact_email, stage, created_at, listing_id")
      .in("listing_id", ids)
      .order("created_at", { ascending: false });
    leads = res.data ?? [];
    error = res.error;
  }

  const titleById = new Map(myListings?.map((l) => [l.id, l.title]) ?? []);

  return (
    <main>
      <h1 className="text-2xl font-semibold text-zinc-900">Lead & pipeline</h1>
      <p className="mt-2 max-w-2xl text-sm text-zinc-600">
        Lead dari formulir di halaman proyek (listing live). Tahap pipeline bisa dikembangkan
        (kanban, penugasan).
      </p>

      {error ? (
        <p className="mt-6 text-sm text-red-600">{error.message}</p>
      ) : !leads?.length ? (
        <p className="mt-8 text-sm text-zinc-500">Belum ada lead.</p>
      ) : (
        <ul className="mt-8 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white shadow-sm">
          {leads.map((row) => (
            <li key={row.id} className="flex flex-wrap items-start justify-between gap-4 px-4 py-4 text-sm">
              <div>
                <p className="font-medium text-zinc-900">{row.contact_email ?? "—"}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Listing:{" "}
                  <Link href={`/project/${row.listing_id}`} className="underline">
                    {titleById.get(row.listing_id) ?? row.listing_id}
                  </Link>
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {new Date(row.created_at).toLocaleString("id-ID")} · {row.stage}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
