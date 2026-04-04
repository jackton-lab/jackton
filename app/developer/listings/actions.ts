"use server";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { revalidatePath } from "next/cache";

export type ActionState = { error?: string; ok?: boolean };

export async function createListing(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase belum dikonfigurasi (.env.local)." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { error: "Anda harus masuk." };
  }

  const title = String(formData.get("title") ?? "").trim();
  const normalized_address = String(formData.get("normalized_address") ?? "").trim();
  if (!title || !normalized_address) {
    return { error: "Judul dan alamat wajib diisi." };
  }

  const { error } = await supabase.from("listings").insert({
    publisher_id: user.id,
    title,
    normalized_address: normalized_address.toLowerCase(),
    status: "draft",
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "Alamat ini sudah terdaftar (anti double listing)." };
    }
    return { error: error.message };
  }

  revalidatePath("/explore");
  revalidatePath("/developer/listings");
  return { ok: true };
}

export async function setListingStatus(
  listingId: string,
  status: "draft" | "in_review" | "live" | "paused" | "archived",
): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase belum dikonfigurasi." };
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Anda harus masuk." };

  const { error } = await supabase.from("listings").update({ status }).eq("id", listingId).eq("publisher_id", user.id);

  if (error) return { error: error.message };
  revalidatePath("/explore");
  revalidatePath("/developer/listings");
  return { ok: true };
}
