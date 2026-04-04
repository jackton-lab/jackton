import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SupabaseSetupHint } from "@/components/supabase-setup-hint";
import { LeadInterestForm } from "./lead-form";

type Props = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;

  if (!isSupabaseConfigured()) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10">
        <SupabaseSetupHint />
      </main>
    );
  }

  const supabase = await createClient();
  const { data: listing, error } = await supabase.from("listings").select("*").eq("id", id).maybeSingle();

  if (error || !listing) {
    notFound();
  }

  const showLeadForm = listing.status === "live";

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link href="/explore" className="text-sm text-zinc-500 hover:text-zinc-800">
        ← Katalog
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900">{listing.title}</h1>
      <p className="mt-2 text-sm text-zinc-600">{listing.normalized_address}</p>
      <p className="mt-1 text-xs text-zinc-400">Status: {listing.status}</p>

      {showLeadForm ? (
        <LeadInterestForm listingId={listing.id} />
      ) : (
        <p className="mt-6 text-sm text-zinc-500">
          Listing ini belum live — formulir minat hanya tampil untuk properti yang dipublikasikan.
        </p>
      )}
    </main>
  );
}
