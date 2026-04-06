"use server";
import { createClient } from "@/lib/supabase/server";
import { createClient as rawSupabase } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

function getRaw() {
  return rawSupabase(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export async function createPostAction(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Login diperlukan" };

  const { data: profile } = await supabase
    .from("profiles").select("kind").eq("id", user.id).single();
  if (!profile || !["developer", "owner"].includes(profile.kind))
    return { error: "Hanya developer/owner yang bisa posting." };

  const caption    = (formData.get("caption") as string) || null;
  const listingId  = (formData.get("listing_id") as string) || null;
  const imageFiles = formData.getAll("images") as File[];
  if (!imageFiles.length) return { error: "Minimal 1 foto." };

  const raw = getRaw();
  const { data: post, error: postErr } = await raw
    .from("posts")
    .insert({ publisher_id: user.id, caption, listing_id: listingId })
    .select("id")
    .single();

  if (postErr || !post) return { error: postErr?.message ?? "Gagal membuat post." };
  const postId = (post as { id: string }).id;

  const fails: string[] = [];
  for (let i = 0; i < imageFiles.length; i++) {
    const file = imageFiles[i];
    const ext  = file.name.split(".").pop() ?? "jpg";
    const path = `${user.id}/${postId}/${i}.${ext}`;

    const { error: upErr } = await supabase.storage
      .from("post-images")
      .upload(path, file, { contentType: file.type, upsert: true });

    if (upErr) { fails.push(upErr.message); continue; }
    await raw.from("post_images")
      .insert({ post_id: postId, storage_path: path, position: i });
  }

  if (fails.length === imageFiles.length) {
    await raw.from("posts").delete().eq("id", postId);
    return { error: `Upload gagal: ${fails[0]}` };
  }

  revalidatePath("/feed");
  revalidatePath("/developer/posts");
  return { ok: true, postId };
}
