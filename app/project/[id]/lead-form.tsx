"use client";

import { useFormState, useFormStatus } from "react-dom";
import { submitLead, type LeadActionState } from "./actions";

const initial: LeadActionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
    >
      {pending ? "Mengirim…" : "Kirim minat"}
    </button>
  );
}

export function LeadForm({ listingId }: { listingId: string }) {
  const bound = submitLead.bind(null, listingId);
  const [state, formAction] = useFormState(bound, initial);

  return (
    <form action={formAction} className="mt-6 flex max-w-lg flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6">
      <h2 className="text-lg font-semibold text-zinc-900">Tertarik dengan properti ini?</h2>
      <label className="block text-sm font-medium text-zinc-700">
        Email
        <input
          type="email"
          name="contact_email"
          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </label>
      <label className="block text-sm font-medium text-zinc-700">
        Telepon
        <input
          type="tel"
          name="contact_phone"
          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </label>
      <label className="block text-sm font-medium text-zinc-700">
        Pesan
        <textarea
          name="message"
          rows={3}
          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
        />
      </label>
      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state.ok ? <p className="text-sm text-emerald-700">Terima kasih — tim penerbit akan menghubungi Anda.</p> : null}
      <SubmitButton />
    </form>
  );
}
