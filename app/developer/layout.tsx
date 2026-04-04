import Link from "next/link";

const nav = [
  { href: "/developer", label: "Ringkasan" },
  { href: "/developer/listings", label: "Inventori & listing" },
  { href: "/developer/leads", label: "Lead & pipeline" },
  { href: "/developer/account", label: "Profil" },
  { href: "/developer/verification", label: "Verifikasi & kepatuhan" },
  { href: "/developer/analytics", label: "Analitik" },
  { href: "/developer/settings", label: "Pengaturan & tim" },
];

export default function DeveloperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-6xl gap-8 px-4 py-8">
      <aside className="hidden w-52 shrink-0 md:block">
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Jackton Developer</p>
        <nav className="mt-4 flex flex-col gap-1 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1.5 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
