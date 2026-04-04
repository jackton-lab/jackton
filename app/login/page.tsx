import type { Metadata } from "next";
import Link from "next/link";
import { EmailLoginForm } from "@/components/email-login-form";

export const metadata: Metadata = {
  title: "Masuk — Jackton",
};

type PageProps = { searchParams: Promise<{ next?: string }> };

export default async function LoginPage({ searchParams }: PageProps) {
  const { next } = await searchParams;
  const nextPath = next && next.startsWith("/") ? next : "/developer";

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-800">
        ← Beranda
      </Link>
      <h1 className="mt-6 text-2xl font-semibold text-zinc-900">Masuk ke Jackton</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Developer dan owner memakai akun yang sama untuk Jackton Developer. Pembeli bisa masuk untuk
        menyimpan pencarian (nanti).
      </p>
      <div className="mt-8">
        <EmailLoginForm nextPath={nextPath} />
      </div>
    </main>
  );
}
