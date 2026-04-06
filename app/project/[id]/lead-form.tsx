"use client";
import { useActionState } from "react";
import { submitLead, type LeadActionState } from "./actions";

export function LeadInterestForm({ listingId }: { listingId: string }) {
  const bound = submitLead.bind(null, listingId);
  const [state, formAction, pending] = useActionState(bound, {} as LeadActionState);

  return (
    <form action={formAction} className="space-y-3 rounded-xl border border-[#1a1a1a] bg-[#0a0a0a] p-5">
      <p className="text-sm font-semibold text-white">Tertarik dengan properti ini?</p>
      <p className="text-xs text-[#555]">Tim developer akan menghubungi kamu langsung — tanpa perantara.</p>
      <input name="contact_email" type="email" required placeholder="email@kamu.com"
        className="w-full rounded-lg border border-[#2a2a2a] bg-[#111] px-3 py-2.5 text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#555] transition-colors" />
      {state?.error && <p className="text-xs text-red-400">{state.error}</p>}
      {state?.ok && <p className="text-xs text-green-400">✓ Terima kasih! Developer akan menghubungi kamu segera.</p>}
      <button type="submit" disabled={pending}
        className="w-full rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-black hover:bg-zinc-100 disabled:opacity-50 transition-colors">
        {pending ? "Mengirim..." : "Hubungi Developer"}
      </button>
    </form>
  );
}
