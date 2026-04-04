import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { ListingRow } from "@/lib/database.types";
import { LeadForm } from "./lead-form";

type Props = { params: Promise<{ id: string }> };

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;

  if (!isSupabaseConfigured()) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-semibold text-zinc-900">Proyek / unit</h1>
        <p className="mt-4 text-zinc-600">Hubungkan Supabase untuk memuat detail listing.</p>
      </main>
    );
  }

  const supabase = await createClient();
  const { data, error } = await supabase.from("listings").select("*").eq("id", id).maybeSingle();

  if (error || !data) {
    notFound();
  }

  const listing = data as ListingRow;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        {listing.status === "live" ? "Listing live" : `Status: ${listing.status}`}
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-zinc-900">{listing.title}</h1>
      <p className="mt-2 text-zinc-600">{listing.normalized_address}</p>
      <p className="mt-6 text-sm text-zinc-500">
        Denah, progress, dan dokumen legal bisa ditambahkan di iterasi berikutnya. Lead masuk ke Jackton
        Developer → Lead & pipeline.
      </p>
      {listing.status === "live" ? <LeadForm listingId={listing.id} /> : null}
    </main>
  );
}
