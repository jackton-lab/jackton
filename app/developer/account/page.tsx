import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SupabaseSetupHint } from "@/components/supabase-setup-hint";
import { ProfileLegalNameForm } from "./profile-form";

export const dynamic = "force-dynamic";

export default async function DeveloperAccountPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main>
        <h1 className="text-2xl font-semibold text-zinc-900">Profil</h1>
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
    redirect("/login?next=/developer/account");
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();

  return (
    <main>
      <Link href="/developer" className="text-sm text-zinc-500 hover:text-zinc-800">
        ← Ringkasan
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-900">Profil penerbit</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Email login: <strong>{user.email}</strong>
        {profile ? (
          <>
            <br />
            Jenis akun saat ini: <strong>{profile.kind}</strong> — ubah ke{" "}
            <code className="rounded bg-zinc-100 px-1">developer</code> atau{" "}
            <code className="rounded bg-zinc-100 px-1">owner</code> di Supabase Table Editor (
            <code className="rounded bg-zinc-100 px-1">profiles</code>) agar bisa membuat listing.
          </>
        ) : null}
      </p>
      <div className="mt-8 max-w-md">
        <ProfileLegalNameForm defaultLegalName={profile?.legal_name ?? ""} />
      </div>
    </main>
  );
}
