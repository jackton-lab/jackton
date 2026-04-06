import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/lib/database.types";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

function cookieHandlers(cookieStore: Awaited<ReturnType<typeof cookies>>) {
  return {
    getAll() { return cookieStore.getAll(); },
    setAll(cookiesToSet: { name: string; value: string; options?: object }[]) {
      try {
        cookiesToSet.forEach(({ name, value, options }) => {
          cookieStore.set(name, value, options as Parameters<typeof cookieStore.set>[2]);
        });
      } catch { /* Server Component — middleware handles session */ }
    },
  };
}

/** Typed client — untuk tabel yang ada di Database type */
export async function createClient() {
  const { url, anonKey } = getSupabasePublicEnv();
  const cookieStore = await cookies();
  return createServerClient<Database>(url, anonKey, { cookies: cookieHandlers(cookieStore) });
}

/** Untyped client — untuk tabel baru (posts, post_images, dll) yang belum di-generate */
export async function createRawClient() {
  const { url, anonKey } = getSupabasePublicEnv();
  const cookieStore = await cookies();
  type AnySchema = Record<string, never>;
  return createServerClient<AnySchema>(url, anonKey, { cookies: cookieHandlers(cookieStore) });
}
