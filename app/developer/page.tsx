import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SupabaseSetupHint } from "@/components/supabase-setup-hint";

export const dynamic = "force-dynamic";

export default async function DeveloperHomePage() {
  if (!isSupabaseConfigured()) {
    return (
      <main>
        <h1 className="text-2xl font-semibold text-zinc-900">Ringkasan operasional</h1>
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
    redirect("/login?next=/developer");
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();

  const { count: liveCount } = await supabase
    .from("listings")
    .select("*", { count: "exact", head: true })
    .eq("publisher_id", user.id)
    .eq("status", "live");

  const { data: myListingRows } = await supabase.from("listings").select("id").eq("publisher_id", user.id);
  const myListingIds = myListingRows?.map((r) => r.id) ?? [];
  let leadCount = 0;
  if (myListingIds.length > 0) {
    const { count } = await supabase
      .from("leads")
      .select("*", { count: "exact", head: true })
      .in("listing_id", myListingIds);
    leadCount = count ?? 0;
  }

  const canPublish = profile?.kind === "developer" || profile?.kind === "owner";

  return (
    <main>
      <h1 className="text-2xl font-semibold text-zinc-900">Ringkasan operasional</h1>
      <p className="mt-2 text-zinc-600">
        Akun: <span className="font-medium text-zinc-800">{user.email}</span>
        {profile ? (
          <>
            {" "}
            · Jenis: <span className="font-medium text-zinc-800">{profile.kind}</span>
            {profile.verification_status !== "verified" ? (
              <span className="text-zinc-500"> (verifikasi: {profile.verification_status})</span>
            ) : null}
          </>
        ) : null}
      </p>

      {!canPublish ? (
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-medium">Belum bisa posting listing</p>
          <p className="mt-1 text-amber-900/90">
            RLS mengizinkan insert hanya untuk profil berjenis <code className="rounded bg-amber-100 px-1">developer</code>{" "}
            atau <code className="rounded bg-amber-100 px-1">owner</code>. Untuk pengujian lokal, ubah baris profil Anda di
            Supabase Table Editor, atau gunakan SQL (lihat komentar di migrasi).
          </p>
          <Link href="/developer/account" className="mt-3 inline-block text-sm font-medium underline">
            Profil & legal name
          </Link>
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-zinc-500">Listing live</p>
          <p className="mt-1 text-2xl font-semibold text-zinc-900">{liveCount ?? 0}</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-zinc-500">Lead</p>
          <p className="mt-1 text-2xl font-semibold text-zinc-900">{leadCount}</p>
        </div>
        <Link
          href="/developer/listings"
          className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300"
        >
          <p className="text-sm font-medium text-zinc-900">Kelola listing →</p>
          <p className="mt-1 text-xs text-zinc-500">Buat draft, lalu set live</p>
        </Link>
      </div>
    </main>
  );
}
