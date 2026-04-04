import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">Jackton App</p>
      <h1 className="mt-2 max-w-2xl text-4xl font-semibold tracking-tight text-zinc-900 md:text-5xl">
        Marketplace properti dari sumber resmi: developer dan owner.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-zinc-600">
        Tidak ada saluran broker. Setiap listing diverifikasi dan didedup lintas akun agar tidak ada
        duplikasi unit yang sama.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/explore"
          className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Jelajahi properti
        </Link>
        <Link
          href="/developer"
          className="rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50"
        >
          Kelola di Jackton Developer
        </Link>
      </div>
      <ul className="mt-16 grid gap-6 sm:grid-cols-3">
        {[
          {
            title: "Verifikasi penerbit",
            body: "Hanya developer atau owner dengan dokumen legal yang dapat mempublikasikan.",
          },
          {
            title: "Anti double listing",
            body: "Identity key alamat + geo (dan ID registry jika ada) mencegah listing ganda.",
          },
          {
            title: "Satu portal operasional",
            body: "Jackton Developer: inventori, harga, promosi, dokumen, dan pipeline lead.",
          },
        ].map((item) => (
          <li key={item.title} className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-zinc-900">{item.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{item.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
