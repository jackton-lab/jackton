export function SupabaseSetupHint() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-950">
      <p className="font-medium">Supabase belum dikonfigurasi</p>
      <ol className="mt-3 list-inside list-decimal space-y-2 text-amber-900/90">
        <li>
          Di terminal project: <code className="rounded bg-amber-100 px-1">npm run jackton:setup</code>{" "}
          (wizard menulis <code className="rounded bg-amber-100 px-1">.env.local</code>).
        </li>
        <li>Atau manual: salin dari <code className="rounded bg-amber-100 px-1">.env.example</code> ke .env.local.</li>
        <li>
          Jalankan SQL di{" "}
          <code className="rounded bg-amber-100 px-1">supabase/migrations/20250404000000_init.sql</code>{" "}
          (SQL Editor).
        </li>
        <li>
          Di Authentication → URL configuration, tambahkan redirect:{" "}
          <code className="rounded bg-amber-100 px-1">http://localhost:3000/auth/callback</code>
        </li>
      </ol>
    </div>
  );
}
