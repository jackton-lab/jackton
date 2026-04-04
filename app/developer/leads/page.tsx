import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

type LeadWithListing = {
  id: string;
  stage: string;
  contact_email: string | null;
  contact_phone: string | null;
  message: string | null;
  created_at: string;
  listings: { title: string } | null;
};

export default async function DeveloperLeadsPage() {
  let rows: LeadWithListing[] = [];
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("leads")
        .select("id, stage, contact_email, contact_phone, message, created_at, listings(title)")
        .order("created_at", { ascending: false });
      rows = (data as LeadWithListing[] | null) ?? [];
    }
  }

  return (
    <main>
      <h1 className="text-2xl font-semibold text-zinc-900">Lead & pipeline</h1>
      <p className="mt-2 max-w-2xl text-zinc-600">
        Lead dari form minat di listing live. Tahap pipeline bisa ditambahkan (update{" "}
        <code className="rounded bg-zinc-100 px-1 text-sm">stage</code>) di iterasi berikutnya.
      </p>
      {!isSupabaseConfigured() ? (
        <p className="mt-6 text-sm text-zinc-500">Aktif setelah Supabase dikonfigurasi.</p>
      ) : rows.length === 0 ? (
        <p className="mt-6 text-sm text-zinc-500">Belum ada lead masuk.</p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-50 text-zinc-600">
              <tr>
                <th className="px-4 py-3 font-medium">Listing</th>
                <th className="px-4 py-3 font-medium">Kontak</th>
                <th className="px-4 py-3 font-medium">Pesan</th>
                <th className="px-4 py-3 font-medium">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-zinc-100">
                  <td className="px-4 py-3 text-zinc-900">{r.listings?.title ?? "—"}</td>
                  <td className="px-4 py-3 text-zinc-600">
                    {[r.contact_email, r.contact_phone].filter(Boolean).join(" · ") || "—"}
                  </td>
                  <td className="max-w-xs truncate px-4 py-3 text-zinc-600">{r.message || "—"}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-zinc-500">
                    {new Date(r.created_at).toLocaleString("id-ID")}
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
