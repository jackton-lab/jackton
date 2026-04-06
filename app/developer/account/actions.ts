"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ProfileActionState = { error?: string; ok?: boolean };

export async function updateProfileLegalName(
  _prev: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login?next=/developer/account");
  }

  const legal_name = String(formData.get("legal_name") ?? "").trim();
  if (!legal_name) {
    return { error: "Nama legal wajib diisi." };
  }

  const { error } = await supabase.from("profiles").update({ legal_name }).eq("id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/developer");
  revalidatePath("/developer/account");
  return { ok: true };
}
