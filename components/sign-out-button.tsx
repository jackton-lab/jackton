"use client";

import { signOut } from "@/app/auth/actions";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut()}
      className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
    >
      Keluar
    </button>
  );
}
