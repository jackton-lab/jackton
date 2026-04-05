import Link from "next/link";
import { JacktonLogo } from "@/components/jackton-logo";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
        <div className="mb-8 flex items-center gap-3">
          <JacktonLogo className="h-10 w-10 text-white" />
          <span className="text-2xl font-black tracking-[-0.05em]">jackton</span>
        </div>
        <h1 className="max-w-2xl text-4xl font-black tracking-[-0.03em] leading-[1.1] sm:text-6xl">
          Instagramnya<br />
          <span className="text-[#666]">properti Indonesia.</span>
        </h1>
        <p className="mt-6 max-w-lg text-base text-[#888] leading-relaxed">
          Platform properti tanpa broker, tanpa iklan, tanpa noise. Developer posting langsung,
          buyer cari properti kredibel sambil baca berita terbaru.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/feed"
            className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-black hover:bg-zinc-100 transition-colors">
            Lihat feed properti
          </Link>
          <Link href="/developer"
            className="rounded-xl border border-[#333] px-6 py-3 text-sm font-bold text-white hover:border-[#555] transition-colors">
            Saya developer →
          </Link>
        </div>
        <p className="mt-5 text-xs text-[#444]">Gratis untuk buyer · Developer mulai dari Rp 0/bulan</p>
      </section>

      {/* DIVIDER */}
      <div className="border-t border-[#111]" />

      {/* UNTUK BUYER */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#555] mb-4">Untuk Pembeli & Investor</p>
        <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl mb-12">
          Cari properti seperti scroll media sosial.
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { icon: "📸", title: "Feed visual", body: "Konten properti dari developer langsung — foto, video, update proyek — tanpa broker di tengah." },
            { icon: "✅", title: "Sumber terverifikasi", body: "Hanya developer dan owner berlisensi yang bisa posting. Tidak ada listing palsu atau duplikat." },
            { icon: "💬", title: "Kontak langsung", body: "Tanya CS atau sales developer langsung dari app. Tidak ada perantara, tidak ada komisi tersembunyi." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-[#1a1a1a] bg-[#0a0a0a] p-6">
              <p className="text-3xl mb-4">{f.icon}</p>
              <h3 className="font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-[#666] leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-[#111]" />

      {/* UNTUK DEVELOPER */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#555] mb-4">Untuk Developer & Owner</p>
        <h2 className="text-2xl font-black tracking-[-0.02em] sm:text-3xl mb-4">
          Pangkas tim marketing.<br />
          <span className="text-[#666]">Ganti dengan Jackton Developer.</span>
        </h2>
        <p className="text-sm text-[#666] leading-relaxed mb-12 max-w-xl">
          Kantor dengan 1 GM, 1 Manager Pemasaran, 1 HRD, 2 SPV Admin, 5 Sales, 1 Markom
          bisa digantikan oleh Jackton Developer — 3–5× lebih hemat, lebih cepat.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: "🏢", title: "Profil brand developer", body: "Halaman brand seperti LinkedIn — foto proyek, spesifikasi, tim sales, semua dalam satu profil." },
            { icon: "📊", title: "Dashboard CRM terpadu", body: "Kelola leads, pipeline, dan status prospek dari satu dashboard. Tidak perlu spreadsheet lagi." },
            { icon: "📋", title: "Manajemen listing", body: "Buat, edit, dan publish listing properti. Anti double listing — satu alamat, satu listing live." },
            { icon: "📈", title: "Analitik organik", body: "Lihat impresi, klik, dan konversi lead dari setiap posting. Tanpa biaya iklan tambahan." },
            { icon: "🤖", title: "Otomasi follow-up", body: "Lead masuk otomatis dinotifikasikan ke tim sales. Tidak ada prospek yang terlewat." },
            { icon: "📱", title: "SEO built-in", body: "Profil dan posting developer terindeks Google. Buyer menemukan kamu dari pencarian organik." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-[#1a1a1a] bg-[#0a0a0a] p-5">
              <p className="text-2xl mb-3">{f.icon}</p>
              <h3 className="font-bold text-white text-sm mb-1.5">{f.title}</h3>
              <p className="text-xs text-[#555] leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/developer"
            className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-black hover:bg-zinc-100 transition-colors">
            Mulai gratis sebagai developer
          </Link>
          <Link href="/feed"
            className="rounded-xl border border-[#333] px-6 py-3 text-sm font-bold text-[#888] hover:text-white hover:border-[#555] transition-colors">
            Lihat contoh feed
          </Link>
        </div>
      </section>

      <div className="border-t border-[#111]" />

      {/* FOOTER */}
      <footer className="mx-auto max-w-5xl px-6 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <JacktonLogo className="h-6 w-6 text-white" />
            <span className="font-black text-white tracking-[-0.03em]">jackton</span>
          </div>
          <p className="text-xs text-[#444]">PT Jack Solusi Media · Salatiga, Jawa Tengah</p>
          <p className="text-xs text-[#444] mt-0.5">team@jackton.xyz · +62 857-2514-3083</p>
        </div>
        <nav className="flex flex-col gap-2 text-xs text-[#555]">
          <Link href="/feed" className="hover:text-white transition-colors">Feed properti</Link>
          <Link href="/explore" className="hover:text-white transition-colors">Cari properti</Link>
          <Link href="/developer" className="hover:text-white transition-colors">Jackton Developer</Link>
          <Link href="/login" className="hover:text-white transition-colors">Masuk</Link>
        </nav>
      </footer>

    </main>
  );
}
