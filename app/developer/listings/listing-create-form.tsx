"use client";

import { useActionState } from "react";
import { createListing, type ListingActionState } from "./actions";

const initial: ListingActionState = {};

export function ListingCreateForm() {
  const [state, formAction, pending] = useActionState(createListing, initial);

  return (
    <form action={formAction} className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h2 className="text-sm font-semibold text-zinc-900">Listing baru (draft)</h2>
      <p className="text-xs text-zinc-500">
        Alamat ternormalisasi dipakai untuk anti double listing (unik saat status live). Contoh:{" "}
        <code className="rounded bg-zinc-100 px-1">jl. merdeka no 1, jakarta selatan</code>
      </p>
      <div>
        <label htmlFor="title" className="block text-xs font-medium text-zinc-600">
          Judul
        </label>
        <input
          id="title"
          name="title"
          required
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          placeholder="Tower A — tipe 2BR"
        />
      </div>
      <div>
        <label htmlFor="normalized_address" className="block text-xs font-medium text-zinc-600">
          Alamat ternormalisasi
        </label>
        <input
          id="normalized_address"
          name="normalized_address"
          required
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>
      {state?.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state?.ok ? <p className="text-sm text-emerald-700">Tersimpan sebagai draft.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {pending ? "Menyimpan…" : "Simpan draft"}
      </button>
    </form>
  );
}
