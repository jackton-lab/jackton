import Link from "next/link";
import { SignupForm } from "./ui";

export default function SignupPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-semibold text-zinc-900">Daftar</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Untuk Jackton Developer. Sudah punya akun?{" "}
        <Link href="/login" className="font-medium text-zinc-900 underline">
          Masuk
        </Link>
      </p>
      <div className="mt-8">
        <SignupForm />
      </div>
    </main>
  );
}
