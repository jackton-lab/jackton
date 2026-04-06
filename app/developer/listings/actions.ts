"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ListingActionState = { error?: string; ok?: boolean };

export async function createListing(
  _prev: ListingActionState,
  formData: FormData,
): Promise<ListingActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login?next=/developer/listings");
  }

  const title = String(formData.get("title") ?? "").trim();
  const normalized_address = String(formData.get("normalized_address") ?? "").trim().toLowerCase();
  if (!title || !normalized_address) {
    return { error: "Judul dan alamat ternormalisasi wajib diisi." };
  }

  const { error } = await supabase.from("listings").insert({
    publisher_id: user.id,
    title,
    normalized_address,
    status: "draft",
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/developer/listings");
  revalidatePath("/explore");
  return { ok: true };
}

export async function setListingLive(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login?next=/developer/listings");
  }

  const { error } = await supabase
    .from("listings")
    .update({ status: "live" })
    .eq("id", id)
    .eq("publisher_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/developer/listings");
  revalidatePath("/explore");
  revalidatePath(`/project/${id}`);
  return { ok: true as const };
}
