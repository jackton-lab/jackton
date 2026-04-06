"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { LeadStage } from "@/lib/database.types";

export async function updateLeadStage(leadId: string, stage: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Unauthorized" };

  const { data: lead } = await supabase.from("leads").select("listing_id").eq("id", leadId).single();
  if (!lead) return { error: "Lead tidak ditemukan" };

  const { data: listing } = await supabase.from("listings")
    .select("publisher_id").eq("id", lead.listing_id).single();
  if (!listing || listing.publisher_id !== user.id) return { error: "Bukan milikmu" };

  await supabase.from("leads").update({ stage: stage as LeadStage }).eq("id", leadId);
  revalidatePath("/developer/leads");
  return { ok: true };
}
