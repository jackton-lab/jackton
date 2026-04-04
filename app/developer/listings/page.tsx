export default function DeveloperListingsPage() {
  return (
    <main>
      <h1 className="text-2xl font-semibold text-zinc-900">Inventori & listing</h1>
      <p className="mt-2 max-w-2xl text-zinc-600">
        Rencana produk: matriks unit (spreadsheet-like), aturan harga & promosi, status publikasi,
        impor massal (CSV/API), dan audit trail perubahan. Identity key wajib sebelum go-live untuk
        mencegah double listing.
      </p>
      <ul className="mt-6 list-inside list-disc text-sm text-zinc-600">
        <li>Draft → review internal → moderasi Jackton → live</li>
        <li>Varian: furnished, view, payment plan — sebagai atribut terstruktur</li>
        <li>Dokumen: brochure, legal, progress foto — vault per proyek</li>
      </ul>
    </main>
  );
}
