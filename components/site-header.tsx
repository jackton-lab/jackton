import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold tracking-tight text-zinc-900">
          Jackton
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600">
          <Link href="/explore" className="hover:text-zinc-900">
            Cari properti
          </Link>
          <Link href="/developer" className="hover:text-zinc-900">
            Jackton Developer
          </Link>
        </nav>
      </div>
    </header>
  );
}
