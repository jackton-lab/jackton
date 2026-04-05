import { createClient } from "@/lib/supabase/server";
import { createClient as rawSupabase } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { CreatePostForm } from "./create-post-form";

export const dynamic = "force-dynamic";

type PostThumb = {
  id: string; caption: string | null; likes_count: number;
  post_images: { storage_path: string; position: number }[];
};

export default async function DeveloperPostsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/developer/posts");

  const { data: profile } = await supabase.from("profiles").select("kind").eq("id", user.id).single();
  const canPost = profile?.kind === "developer" || profile?.kind === "owner";

  const { data: listings } = await supabase
    .from("listings").select("id, title")
    .eq("publisher_id", user.id).order("created_at", { ascending: false });

  const raw = rawSupabase(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data: rawPosts } = await raw
    .from("posts")
    .select("id, caption, likes_count, post_images(storage_path, position)")
    .eq("publisher_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  const posts = (rawPosts ?? []) as PostThumb[];
  const SUPA = process.env.NEXT_PUBLIC_SUPABASE_URL!;

  return (
    <main className="space-y-8">
      <h1 className="text-xl font-semibold text-white">Postingan Feed</h1>

      {!canPost && (
        <div className="rounded-lg border border-amber-800 bg-amber-950/30 p-4 text-sm text-amber-300">
          Akun berjenis <strong>{profile?.kind}</strong>. Hanya developer/owner yang bisa posting.{" "}
          <a href="/developer/account" className="underline">Ubah di Profil</a>.
        </div>
      )}

      {canPost && <CreatePostForm listings={listings ?? []} />}

      {posts.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-[#444] mb-3 uppercase tracking-widest">
            {posts.length} postingan
          </h2>
          <div className="grid grid-cols-3 gap-px bg-[#222]">
            {posts.map((p) => {
              const sorted = [...(p.post_images ?? [])].sort((a, b) => a.position - b.position);
              const thumb  = sorted[0]?.storage_path
                ? `${SUPA}/storage/v1/object/public/post-images/${sorted[0].storage_path}` : null;
              return (
                <div key={p.id} className="relative aspect-square bg-[#111] overflow-hidden group">
                  {thumb
                    ? <img src={thumb} alt="" className="w-full h-full object-cover" />
                    : <div className="w-full h-full flex items-center justify-center text-[#333] text-xs">No img</div>
                  }
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                    <span className="text-sm text-white font-medium">♥ {p.likes_count}</span>
                    {p.caption && <span className="text-[10px] text-[#aaa] px-2 text-center line-clamp-2">{p.caption}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}
