import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createClient as rawSupabase } from "@supabase/supabase-js";
import type { LeadStage } from "@/lib/database.types";

export const dynamic = "force-dynamic";

const FUNNEL: { label: string; key: LeadStage }[] = [
  { label: "Baru", key: "new" },
  { label: "Qualified", key: "qualified" },
  { label: "Kunjungan", key: "visit_scheduled" },
  { label: "Negosiasi", key: "negotiation" },
  { label: "Berhasil", key: "won" },
];

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-5">
      <p className="text-xs text-[#555] uppercase tracking-wider mb-1">{label}</p>
      <p className="text-3xl font-black text-white">{value}</p>
      {sub && <p className="text-xs text-[#444] mt-1">{sub}</p>}
    </div>
  );
}

export default async function DeveloperAnalyticsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/developer/analytics");

  const raw = rawSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

  const { data: listings } = await supabase.from("listings")
    .select("id, title, status").eq("publisher_id", user.id);
  const listingIds = listings?.map((l) => l.id) ?? [];
  const liveCount = listings?.filter((l) => l.status === "live").length ?? 0;

  // Lead counts
  let totalLeads = 0, wonLeads = 0;
  const stageCounts: Record<string, number> = {};
  if (listingIds.length > 0) {
    const { data: allLeads } = await supabase.from("leads")
      .select("stage").in("listing_id", listingIds);
    totalLeads = allLeads?.length ?? 0;
    wonLeads = allLeads?.filter((l) => l.stage === "won").length ?? 0;
    for (const l of allLeads ?? []) {
      stageCounts[l.stage] = (stageCounts[l.stage] ?? 0) + 1;
    }
  }

  // Posts & likes
  const { data: posts } = await raw.from("posts")
    .select("id, likes_count, caption, created_at, post_images(storage_path, position)")
    .eq("publisher_id", user.id).order("likes_count", { ascending: false }).limit(5);

  const totalPosts = posts?.length ?? 0;
  const totalLikes = (posts ?? []).reduce((s: number, p: { likes_count: number }) => s + (p.likes_count ?? 0), 0);
  const winRate = totalLeads > 0 ? Math.round((wonLeads / totalLeads) * 100) : 0;
  const SUPA = process.env.NEXT_PUBLIC_SUPABASE_URL!;

  return (
    <main className="space-y-8">
      <h1 className="text-xl font-semibold text-white">Analitik</h1>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Listing Live" value={liveCount} sub={`dari ${listings?.length ?? 0} total`} />
        <StatCard label="Total Lead" value={totalLeads} sub="semua channel" />
        <StatCard label="Win Rate" value={`${winRate}%`} sub={`${wonLeads} berhasil`} />
        <StatCard label="Total Likes" value={totalLikes.toLocaleString("id-ID")} sub={`${totalPosts} postingan`} />
      </div>

      {totalPosts > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest mb-4">Postingan Terbaik</h2>
          <div className="space-y-2">
            {(posts as any[]).map((p, i) => {
              const sorted = [...(p.post_images ?? [])].sort((a: any, b: any) => a.position - b.position);
              const thumb = sorted[0]?.storage_path
                ? `${SUPA}/storage/v1/object/public/post-images/${sorted[0].storage_path}` : null;
              return (
                <div key={p.id} className="flex items-center gap-4 rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-3">
                  <span className="text-lg font-black text-[#333] w-6 text-center">{i + 1}</span>
                  {thumb
                    ? <img src={thumb} alt="" className="h-12 w-12 rounded-lg object-cover flex-shrink-0" />
                    : <div className="h-12 w-12 rounded-lg bg-[#111] flex-shrink-0" />}
                  <p className="flex-1 text-sm text-[#888] line-clamp-2">{p.caption ?? "—"}</p>
                  <div className="text-right flex-shrink-0">
                    <p className="text-lg font-black text-white">{p.likes_count}</p>
                    <p className="text-[10px] text-[#444]">likes</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {totalLeads > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-[#555] uppercase tracking-widest mb-4">Funnel Lead</h2>
          {FUNNEL.map(({ label, key }) => {
            const count = stageCounts[key] ?? 0;
            const pct = totalLeads > 0 ? Math.round((count / totalLeads) * 100) : 0;
            return (
              <div key={key} className="mb-3">
                <div className="flex justify-between text-xs text-[#666] mb-1">
                  <span>{label}</span><span>{count}</span>
                </div>
                <div className="h-1.5 bg-[#111] rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
