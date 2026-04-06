import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Untyped Supabase client untuk tabel baru (posts, post_images, post_likes, saved_posts).
 * Hanya dipakai di server actions — JANGAN dipakai untuk auth.
 */
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
