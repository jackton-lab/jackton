export default function ExplorePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900">Cari properti</h1>
      <p className="mt-2 text-zinc-600">
        MVP: filter peta, tipe, harga, dan status serah terima akan terhubung ke API. Struktur data
        sudah didefinisikan di <code className="rounded bg-zinc-100 px-1 text-sm">lib/domain.ts</code>.
      </p>
      <div className="mt-8 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-12 text-center text-sm text-zinc-500">
        Placeholder katalog — pasang data real setelah backend & verifikasi siap.
      </div>
    </main>
  );
}
