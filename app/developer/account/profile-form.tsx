"use client";

import { useActionState } from "react";
import { updateProfileLegalName, type ProfileActionState } from "./actions";

const initial: ProfileActionState = {};

export function ProfileLegalNameForm({ defaultLegalName }: { defaultLegalName: string }) {
  const [state, formAction, pending] = useActionState(updateProfileLegalName, initial);

  return (
    <form action={formAction} className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="legal_name" className="block text-sm font-medium text-zinc-700">
          Nama legal (perusahaan / pemilik)
        </label>
        <input
          id="legal_name"
          name="legal_name"
          required
          defaultValue={defaultLegalName}
          className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
        />
      </div>
      {state?.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state?.ok ? <p className="text-sm text-emerald-700">Profil diperbarui.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {pending ? "Menyimpan…" : "Simpan"}
      </button>
    </form>
  );
}
