import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createClient as rawSupabase } from "@supabase/supabase-js";
import { LeadInterestForm } from "./lead-form";

type Props = { params: Promise<{ id: string }> };
export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: listing, error } = await supabase.from("listings").select("*").eq("id", id).maybeSingle();
  if (error || !listing) notFound();

  // Ambil posts yang ditautkan ke listing ini
  const raw = rawSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { data: posts } = await raw.from("posts")
    .select("id, caption, likes_count, created_at, post_images(storage_path, position)")
    .eq("listing_id", id).order("created_at", { ascending: false });

  // Info publisher
  const { data: publisher } = await supabase.from("profiles")
    .select("legal_name, kind, verification_status").eq("id", listing.publisher_id).single();

  const SUPA = process.env.NEXT_PUBLIC_SUPABASE_URL!;

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <Link href="/explore" className="text-xs text-[#555] hover:text-white transition-colors">
        ← Kembali ke katalog
      </Link>

      {/* Header */}
      <div className="mt-6 mb-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">{listing.title}</h1>
            <p className="mt-1 text-sm text-[#666]">{listing.normalized_address}</p>
          </div>
          <span className={`flex-shrink-0 mt-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${
            listing.status === "live"
              ? "text-green-400 border-green-900 bg-green-950/30"
              : "text-zinc-500 border-zinc-800 bg-zinc-900/30"
          }`}>{listing.status}</span>
        </div>

        {/* Publisher info */}
        {publisher && (
          <div className="mt-4 flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-xs font-bold text-white">
              {(publisher.legal_name ?? "D").charAt(0)}
            </div>
            <span className="text-sm text-[#666]">{publisher.legal_name ?? "Developer"}</span>
            {publisher.verification_status === "verified" && (
              <svg className="h-4 w-4" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="7" fill="white"/>
                <path d="M4 7l2 2 4-4" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
        )}

        {/* Google Maps link */}
        {listing.lat && listing.lng && (
          <a href={`https://maps.google.com/?q=${listing.lat},${listing.lng}`}
            target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#222] px-3 py-2 text-xs text-[#666] hover:text-white hover:border-[#444] transition-colors">
            📍 Lihat di Google Maps
          </a>
        )}
      </div>

      {/* Posts terkait */}
      {(posts ?? []).length > 0 && (
        <div className="mb-8">
          <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest mb-4">Galeri & Update</h2>
          <div className="grid grid-cols-2 gap-1">
            {(posts as any[]).map((p) => {
              const sorted = [...(p.post_images ?? [])].sort((a: any, b: any) => a.position - b.position);
              const thumb = sorted[0]?.storage_path
                ? `${SUPA}/storage/v1/object/public/post-images/${sorted[0].storage_path}` : null;
              return (
                <div key={p.id} className="relative aspect-square bg-[#111] rounded-lg overflow-hidden group">
                  {thumb
                    ? <img src={thumb} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-[#333] text-sm">No img</div>
                  }
                  {p.caption && (
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                      <p className="text-xs text-white line-clamp-3">{p.caption}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Lead form */}
      {listing.status === "live" ? (
        <LeadInterestForm listingId={listing.id} />
      ) : (
        <div className="rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-6 text-center">
          <p className="text-sm text-[#444]">Properti ini belum dipublikasikan secara live.</p>
        </div>
      )}
    </main>
  );
}
