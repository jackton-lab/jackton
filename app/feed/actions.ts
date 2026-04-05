"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createClient as rawSupabase } from "@supabase/supabase-js";

function getRaw() {
  return rawSupabase(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export async function toggleLike(postId: string, currentlyLiked: boolean) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Login diperlukan" };
  const raw = getRaw();
  if (currentlyLiked) {
    await raw.from("post_likes").delete().eq("post_id", postId).eq("user_id", user.id);
  } else {
    await raw.from("post_likes").insert({ post_id: postId, user_id: user.id });
  }
  revalidatePath("/feed");
  return { ok: true };
}

export async function toggleSave(postId: string, currentlySaved: boolean) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Login diperlukan" };
  const raw = getRaw();
  if (currentlySaved) {
    await raw.from("saved_posts").delete().eq("post_id", postId).eq("user_id", user.id);
  } else {
    await raw.from("saved_posts").insert({ post_id: postId, user_id: user.id });
  }
  revalidatePath("/feed");
  return { ok: true };
}

export async function submitLead(listingId: string, email: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    listing_id: listingId, contact_email: email,
    source: "jackton_feed", stage: "new",
  });
  if (error) return { error: error.message };
  return { ok: true };
}
