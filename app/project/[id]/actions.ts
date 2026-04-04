"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type LeadActionState = { error?: string; ok?: boolean };

export async function submitLead(
  listingId: string,
  _prev: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const contact_email = String(formData.get("contact_email") ?? "").trim();
  if (!contact_email) {
    return { error: "Email wajib diisi." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    listing_id: listingId,
    contact_email,
    source: "jackton_app",
    stage: "new",
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath(`/project/${listingId}`);
  revalidatePath("/developer");
  revalidatePath("/developer/leads");
  return { ok: true };
}
