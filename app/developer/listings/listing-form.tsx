"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createListing, type ActionState } from "./actions";

const initial: ActionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
    >
      {pending ? "Menyimpan…" : "Simpan draft"}
    </button>
  );
}

export function ListingForm() {
  const [state, formAction] = useFormState(createListing, initial);

  return (
    <form action={formAction} className="mt-6 flex max-w-lg flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-zinc-900">Listing baru</h2>
      <label className="block text-sm font-medium text-zinc-700">
        Judul
        <input
          name="title"
          required
          placeholder="Contoh: Tower A — tipe 2BR"
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </label>
      <label className="block text-sm font-medium text-zinc-700">
        Alamat ternormalisasi (unik)
        <input
          name="normalized_address"
          required
          placeholder="jl. contoh no 1, kota — dipakai sebagai kunci anti duplikasi"
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </label>
      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state.ok ? <p className="text-sm text-emerald-700">Tersimpan sebagai draft.</p> : null}
      <SubmitButton />
    </form>
  );
}
