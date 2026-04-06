import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createClient as rawSupabase } from "@supabase/supabase-js";
import { LeadStageActions } from "./lead-stage-actions";

export const dynamic = "force-dynamic";

const STAGES = ["new","qualified","visit_scheduled","negotiation","won","lost"] as const;
const STAGE_LABEL: Record<string, string> = {
  new: "Baru", qualified: "Qualified", visit_scheduled: "Jadwal Kunjungan",
  negotiation: "Negosiasi", won: "Berhasil", lost: "Gagal",
};
const STAGE_COLOR: Record<string, string> = {
  new: "text-blue-400 bg-blue-950/40 border-blue-900",
  qualified: "text-yellow-400 bg-yellow-950/40 border-yellow-900",
  visit_scheduled: "text-purple-400 bg-purple-950/40 border-purple-900",
  negotiation: "text-orange-400 bg-orange-950/40 border-orange-900",
  won: "text-green-400 bg-green-950/40 border-green-900",
  lost: "text-zinc-500 bg-zinc-900/40 border-zinc-800",
};

export default async function DeveloperLeadsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/developer/leads");

  const { data: myListings } = await supabase
    .from("listings").select("id, title").eq("publisher_id", user.id);
  const ids = myListings?.map((l) => l.id) ?? [];

  let leads: { id: string; contact_email: string | null; stage: string; created_at: string; listing_id: string; source: string }[] = [];
  if (ids.length > 0) {
    const res = await supabase.from("leads")
      .select("id, contact_email, stage, created_at, listing_id, source")
      .in("listing_id", ids).order("created_at", { ascending: false });
    leads = res.data ?? [];
  }

  // Leads dari posts (feed) — pakai raw client
  const raw = rawSupabase(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { data: postLeads } = await raw.from("leads")
    .select("id, contact_email, stage, created_at, listing_id, source")
    .eq("source", "jackton_feed")
    .order("created_at", { ascending: false })
    .limit(50);

  const allLeads = [...leads, ...(postLeads ?? [])].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  const titleById = new Map(myListings?.map((l) => [l.id, l.title]) ?? []);

  // Group by stage untuk summary
  const countByStage = STAGES.reduce((acc, s) => {
    acc[s] = allLeads.filter((l) => l.stage === s).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <main className="space-y-8">
      <div>
        <h1 className="text-xl font-semibold text-white">Lead & Pipeline</h1>
        <p className="mt-1 text-sm text-[#555]">Semua prospek dari listing dan feed postingan.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {STAGES.map((s) => (
          <div key={s} className={`rounded-xl border p-3 ${STAGE_COLOR[s]}`}>
            <p className="text-2xl font-black">{countByStage[s]}</p>
            <p className="text-[10px] mt-0.5 opacity-80">{STAGE_LABEL[s]}</p>
          </div>
        ))}
      </div>

      {/* Lead table */}
      {allLeads.length === 0 ? (
        <div className="rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-12 text-center">
          <p className="text-3xl mb-3">📭</p>
          <p className="text-sm text-[#555]">Belum ada lead masuk.</p>
          <p className="text-xs text-[#333] mt-1">Lead muncul saat buyer klik &quot;Hubungi Developer&quot; di feed atau halaman proyek.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-[#1a1a1a] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1a1a1a] bg-[#0a0a0a]">
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#555] uppercase tracking-wider">Kontak</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#555] uppercase tracking-wider hidden sm:table-cell">Listing</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#555] uppercase tracking-wider">Stage</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#555] uppercase tracking-wider hidden md:table-cell">Waktu</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-[#555] uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111]">
              {allLeads.map((lead) => (
                <tr key={lead.id} className="bg-black hover:bg-[#0a0a0a] transition-colors">
                  <td className="px-4 py-3 text-white font-medium">
                    {lead.contact_email ?? <span className="text-[#444]">—</span>}
                    <span className="ml-2 text-[10px] text-[#333]">{lead.source === "jackton_feed" ? "feed" : "listing"}</span>
                  </td>
                  <td className="px-4 py-3 text-[#666] hidden sm:table-cell text-xs">
                    {titleById.get(lead.listing_id) ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${STAGE_COLOR[lead.stage]}`}>
                      {STAGE_LABEL[lead.stage] ?? lead.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#444] text-xs hidden md:table-cell">
                    {new Date(lead.created_at).toLocaleDateString("id-ID", { day:"numeric", month:"short", year:"2-digit" })}
                  </td>
                  <td className="px-4 py-3">
                    <LeadStageActions leadId={lead.id} currentStage={lead.stage} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
