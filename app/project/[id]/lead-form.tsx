"use client";

import { useActionState } from "react";
import { submitLead, type LeadActionState } from "./actions";

type Props = { listingId: string };

export function LeadInterestForm({ listingId }: Props) {
  const bound = submitLead.bind(null, listingId);
  const initial: LeadActionState = {};
  const [state, formAction, pending] = useActionState(bound, initial);

  return (
    <form action={formAction} className="mt-6 space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
      <p className="text-sm font-medium text-zinc-900">Tertarik dengan properti ini?</p>
      <div>
        <label htmlFor="contact_email" className="sr-only">
          Email
        </label>
        <input
          id="contact_email"
          name="contact_email"
          type="email"
          required
          placeholder="email@anda.com"
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
        />
      </div>
      {state?.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state?.ok ? <p className="text-sm text-emerald-700">Terima kasih — penerbit akan menghubungi Anda.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {pending ? "Mengirim…" : "Kirim minat"}
      </button>
    </form>
  );
}
