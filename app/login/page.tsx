import type { Metadata } from "next";
import Link from "next/link";
import { EmailLoginForm } from "@/components/email-login-form";

export const metadata: Metadata = { title: "Masuk — Jackton" };

type PageProps = { searchParams: Promise<{ next?: string }> };

export default async function LoginPage({ searchParams }: PageProps) {
  const { next } = await searchParams;
  const nextPath = next && next.startsWith("/") ? next : "/developer";

  return (
    <main className="flex min-h-[calc(100vh-52px)] items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <Link href="/" className="text-xs text-[#555] hover:text-white transition-colors">← Beranda</Link>
        <h1 className="mt-6 text-2xl font-black text-white tracking-tight">Masuk ke Jackton</h1>
        <p className="mt-2 text-sm text-[#555] leading-relaxed">
          Gunakan email untuk login. Developer, owner, dan buyer memakai akun yang sama.
        </p>
        <div className="mt-8">
          <EmailLoginForm nextPath={nextPath} />
        </div>
        <p className="mt-6 text-center text-xs text-[#444]">
          Belum punya akun?{" "}
          <Link href="/signup" className="text-white underline-offset-2 hover:underline">Daftar gratis</Link>
        </p>
      </div>
    </main>
  );
}
