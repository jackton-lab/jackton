import Link from "next/link";
import { LoginForm } from "./ui";

type Props = { searchParams: Promise<{ next?: string; error?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-semibold text-zinc-900">Masuk</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Akun developer/owner Jackton. Belum punya akun?{" "}
        <Link href="/signup" className="font-medium text-zinc-900 underline">
          Daftar
        </Link>
      </p>
      {params.error ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {decodeURIComponent(params.error)}
        </p>
      ) : null}
      <div className="mt-8">
        <LoginForm nextPath={params.next ?? "/developer"} />
      </div>
    </main>
  );
}
