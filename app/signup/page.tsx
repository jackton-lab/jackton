import type { Metadata } from "next";
import Link from "next/link";
import { EmailLoginForm } from "@/components/email-login-form";

export const metadata: Metadata = {
  title: "Daftar — Jackton",
};

type PageProps = { searchParams: Promise<{ next?: string }> };

export default async function SignupPage({ searchParams }: PageProps) {
  const { next } = await searchParams;
  const nextPath = next && next.startsWith("/") ? next : "/developer";

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-800">
        ← Beranda
      </Link>
      <h1 className="mt-6 text-2xl font-semibold text-zinc-900">Daftar</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Supabase membuat akun otomatis saat Anda memakai magic link pertama kali. Sudah punya akun?{" "}
        <Link href="/login" className="font-medium text-zinc-900 underline">
          Masuk
        </Link>
      </p>
      <div className="mt-8">
        <EmailLoginForm nextPath={nextPath} />
      </div>
    </main>
  );
}
