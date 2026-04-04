"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type LeadActionState = { error?: string; ok?: boolean };

export async function submitLead(
  listingId: string,
  _prev: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase belum dikonfigurasi." };
  }

  const contact_email = String(formData.get("contact_email") ?? "").trim();
  const contact_phone = String(formData.get("contact_phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  if (!contact_email && !contact_phone) {
    return { error: "Isi email atau nomor telepon." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    listing_id: listingId,
    contact_email: contact_email || null,
    contact_phone: contact_phone || null,
    message: message || null,
    source: "jackton_app",
    stage: "new",
  });

  if (error) return { error: error.message };
  return { ok: true };
}
