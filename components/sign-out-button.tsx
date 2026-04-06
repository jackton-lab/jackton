"use client";
import { signOut } from "@/app/auth/actions";

export function SignOutButton() {
  return (
    <button type="button" onClick={() => signOut()}
      className="text-xs font-medium text-[#555] hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-[#111]">
      Keluar
    </button>
  );
}
