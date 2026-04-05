import Link from "next/link";

const nav = [
  { href: "/developer", label: "Ringkasan" },
  { href: "/developer/posts", label: "Postingan feed" },
  { href: "/developer/listings", label: "Inventori & listing" },
  { href: "/developer/leads", label: "Lead & pipeline" },
  { href: "/developer/account", label: "Profil" },
  { href: "/developer/verification", label: "Verifikasi" },
  { href: "/developer/analytics", label: "Analitik" },
  { href: "/developer/settings", label: "Pengaturan & tim" },
];

export default function DeveloperLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.25rem)] max-w-6xl gap-8 px-4 py-8">
      <aside className="hidden w-48 shrink-0 md:block">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[#555]">Jackton Developer</p>
        <nav className="mt-4 flex flex-col gap-0.5 text-sm">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}
              className="rounded-lg px-3 py-2 text-[#888] hover:bg-[#111] hover:text-white transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
