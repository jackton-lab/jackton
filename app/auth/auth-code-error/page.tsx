import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="text-xl font-semibold text-zinc-900">Gagal masuk</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Link login kadaluarsa atau tidak valid. Minta link baru dari halaman masuk.
      </p>
      <Link href="/login" className="mt-6 inline-block text-sm font-medium text-zinc-900 underline">
        Kembali ke masuk
      </Link>
    </main>
  );
}
